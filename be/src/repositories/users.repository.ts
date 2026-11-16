import { pool } from "../db.ts";

export interface PublicUser {
  id: number;
  name: string;
  email: string;
}

interface UserWithHash extends PublicUser {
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
    RETURNING id, name, email`,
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
  const { rows } = await pool.query(
    `SELECT id, name, email FROM users WHERE id = $1`,
    [id],
  );
  return rows[0] ?? null;
}
