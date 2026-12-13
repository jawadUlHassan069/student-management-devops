import pg from "pg";

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://sms:sms123@localhost:5433/students",
});

export async function initDb() {
  await pool.query(`CREATE TABLE IF NOT EXISTS students (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    course TEXT NOT NULL
  )`);
}