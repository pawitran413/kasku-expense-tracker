import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} belum diset di .env`);
  return value;
}

const rawJwtSecret = required("JWT_SECRET");

if (rawJwtSecret.length < 32)
  throw new Error("JWT secret minimal 32 karakter");

export const DATABASE_URL = required("DATABASE_URL");
export const JWT_SECRET = rawJwtSecret;
export const PORT = Number(process.env.PORT) || 3000;
export const TRUST_PROXY = Number(required("TRUST_PROXY")) || 0;
export const HOST = process.env.HOST || "127.0.0.1";

export const CORS_ORIGINS = required("CORS_ORIGINS")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
