import { pool } from "../db.ts";

export interface TransactionRow {
  id: number;
  amount: string;
  note: string | null;
  date: Date;
  categoryId: number; // Buat apa
  categoryName: string;
}

interface SavedTransaction {
  id: number;
  amount: string;
  note: string | null;
  date: Date;
  categoryId: number;
}

export interface SummaryRow {
  categoryId: number;
  categoryName: string;
  total: string;
  count: number;
}

const FILTER = `
  t.user_id = $1
  AND c.type = 'EXPENSE'
  AND ($2::timestamptz IS NULL OR t.date >= $2)
  AND ($3::timestamptz IS NULL OR t.date < $3)
  AND ($4::int IS NULL OR t.category_id = $4)`;

export interface ListFilter {
  userId: number;
  from: Date | null;
  to: Date | null;
  categoryId: number | null;
}

export async function list(filter: ListFilter, limit: number, offset: number) {
  const params = [filter.userId, filter.from, filter.to, filter.categoryId];

  const [items, count] = await Promise.all([
    pool.query<TransactionRow>(
      `SELECT t.id, t.amount, t.note, t.date, c.id AS "categoryId", c.name AS "categoryName"
      FROM transactions t
      JOIN categories c ON c.id = t.category_id
      WHERE ${FILTER}
      ORDER BY t.date DESC, t.id DESC
      LIMIT $5 OFFSET $6`,
      [...params, limit, offset],
    ),
    pool.query<{ total: number }>(
      `SELECT COUNT(*)::int AS total
      FROM transactions t
      JOIN categories c ON c.id = t.category_id
      WHERE ${FILTER}`,
      params,
    ),
  ]);

  return { rows: items.rows, total: count.rows[0].total };
}

export async function getById(userId: number, id: number) {
  const { rows } = await pool.query<TransactionRow>(
    `SELECT t.id, t.amount, t.note, t.date, c.id AS "categoryId", c.name AS "categoryName"
    FROM transactions t
    JOIN categories c ON c.id = t.category_id
    WHERE t.id = $1 AND t.user_id = $2`,
    [id, userId],
  );
  return rows[0] ?? null;
}

export async function summarize(
  userId: number,
  from: Date | null,
  to: Date | null,
) {
  const { rows } = await pool.query<SummaryRow>(
    `SELECT c.id AS "categoryId", c.name AS "categoryName", SUM(t.amount) AS total, COUNT(*)::int AS count
    FROM transactions t
    JOIN categories c ON c.id = t.category_id
    WHERE t.user_id = $1
      AND c.type = 'EXPENSE'
      AND ($2::timestamptz IS NULL OR t.date >= $2)
      AND ($3::timestamptz IS NULL OR t.date < $3)
    GROUP BY c.id, c.name
    ORDER BY total DESC`,
    [userId, from, to],
  );
  return rows;
}

interface CreateInput {
  userId: number;
  categoryId: number;
  amount: string;
  note: string | null;
  date: Date | null;
}

// Cek kepemilikan kategori dan INSERT dalam satu query.
// Kategori bukan milik user (atau bukan EXPENSE) -> 0 baris -> null.
export async function create(input: CreateInput) {
  const { rows } = await pool.query<SavedTransaction>(
    `INSERT INTO transactions (user_id, category_id, amount, note, date)
    SELECT c.user_id, c.id, $3::numeric, $4::text, COALESCE($5::timestamptz, now())
    FROM categories c
    WHERE c.id = $2 AND c.user_id = $1 AND c.type = 'EXPENSE'
    RETURNING id, amount, note, date, category_id AS "categoryId"`,
    [input.userId, input.categoryId, input.amount, input.note, input.date],
  );
  return rows[0] ?? null;
}

// Whitelist: nama kolom hanya berasal dari sini, bukan dari input user.
const COLUMNS = {
  categoryId: "category_id",
  amount: "amount",
  note: "note",
  date: "date",
} as const;

type Patch = Partial<{
  categoryId: number;
  amount: string;
  note: string | null;
  date: Date;
}>;

export async function update(userId: number, id: number, patch: Patch) {
  const values: unknown[] = [id, userId];
  const sets = ["updated_at = now()"];
  let categoryParam = 0;

  for (const key of Object.keys(COLUMNS) as (keyof typeof COLUMNS)[]) {
    const value = patch[key];
    if (value === undefined) continue;
    values.push(value);
    sets.push(`${COLUMNS[key]} = $${values.length}`);
    if (key === "categoryId") categoryParam = values.length;
  }

  const ownsCategory = categoryParam
    ? `AND EXISTS
    (SELECT 1 FROM categories c
    WHERE c.id = $${categoryParam}
    AND c.user_id = $2
    AND c.type = 'EXPENSE')`
    : "";

  const { rows } = await pool.query<SavedTransaction>(
    `UPDATE transactions
    SET ${sets.join(", ")}
    WHERE id = $1 AND user_id = $2 ${ownsCategory}
    RETURNING id, amount, note, date, category_id AS "categoryId"`,
    values,
  );
  return rows[0] ?? null;
}

export async function remove(userId: number, id: number) {
  const { rowCount } = await pool.query(
    `DELETE FROM transactions
    WHERE id = $1 AND user_id = $2`,
    [id, userId],
  );
  return rowCount === 1;
}
