import { pool } from "../db.ts";

export interface Category {
  id: number;
  name: string;
  type: "INCOME" | "EXPENSE";
  createdAt: Date;
}

export async function listByUser(userId: number) {
  const { rows } = await pool.query<Category>(
    `SELECT id, name, type, created_at AS "createdAt"
    FROM categories
    WHERE user_id = $1
    ORDER BY type, name`,
    [userId],
  );
  return rows;
}

export async function create(userId: number, name: string) {
  const { rows } = await pool.query<Category>(
    `INSERT INTO categories (user_id, name)
    VALUES ($1, $2)
    RETURNING id, name, type, created_at AS "createdAt"`,
    [userId, name],
  );
  return rows[0];
}

export async function rename(userId: number, id: number, name: string) {
  const { rows } = await pool.query(
    `UPDATE categories
    SET name = $3
    WHERE id = $1 AND user_id = $2
    RETURNING id, name, type, created_at AS "createdAt"`,
    [id, userId, name],
  );
  return rows[0] ?? null;
}

export async function remove(userId: number, id: number) {
  const { rowCount } = await pool.query(
    `DELETE FROM categories
    WHERE id = $1 AND user_id = $2`,
    [id, userId],
  );
  return rowCount === 1;
}
