import express from "express";
import { pool } from "./db.js";

export const app = express();
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.get("/api/students", async (req, res, next) => {
  try {
    const { rows } = await pool.query("SELECT * FROM students ORDER BY id");
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

app.post("/api/students", async (req, res, next) => {
  const { name, email, course } = req.body ?? {};
  if (!name || !email || !course) {
    return res.status(400).json({ error: "Name, email and course are required" });
  }
  try {
    const { rows } = await pool.query(
      "INSERT INTO students (name, email, course) VALUES ($1, $2, $3) RETURNING *",
      [name, email, course]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});