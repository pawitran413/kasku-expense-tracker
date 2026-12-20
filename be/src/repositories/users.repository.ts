import { pool } from "../db.ts";

export interface PublicUser {
  id: number;
  name: string;
  email: string;
  monthlyBudget: string | null;
}

interface UserWithHash extends Omit<PublicUser, "monthly_budget"> {
  passwordHash: string;
}

export async function createUser(
  name: string,
  email: string,
  passwordHash: string,
) {
  const { rows } = await pool.query<PublicUser>(
    `INSERT INTO users (name, email, password_hash)
    VALUES ($1, $2, $3)
    RETURNING id, name, email, monthly_budget AS "monthlyBudget"`,
    [name, email, passwordHash],
  );
  return rows[0];
}

export async function findUserByEmail(email: string) {
  const { rows } = await pool.query<UserWithHash>(
    `SELECT id, name, email, password_hash AS "passwordHash"
    FROM users
    WHERE email = $1`,
    [email],
  );
  return rows[0] ?? null;
}

export async function findUserById(id: number) {
  const { rows } = await pool.query<PublicUser>(
    `SELECT id, name, email, monthly_budget AS "monthlyBudget"
    FROM users WHERE id = $1`,
    [id],
  );
  return rows[0] ?? null;
}

export async function updateMonthlyBudget(
  id: number,
  monthlyBudget: string | null,
) {
  const { rows } = await pool.query<PublicUser>(
    `UPDATE users
    SET monthly_budget = $2, updated_at = now()
    WHERE id = $1
    RETURNING id, name, email, monthly_budget AS "monthlyBudget"`,
    [id, monthlyBudget],
  );
  return rows[0] ?? null;
}
