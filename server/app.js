import express from "express";
import { pool } from "./db.js";
import { fileURLToPath } from "node:url";

export const app = express();
app.use(express.json());
app.use(express.static(fileURLToPath(new URL("./public", import.meta.url))));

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

app.put("/api/students/:id", async (req, res, next) => {
  const { name, email, course } = req.body ?? {};
  if (!name || !email || !course) {
    return res.status(400).json({ error: "Name, email and course are required" });
  }
  try {
    const { rows } = await pool.query(
      "UPDATE students SET name=$1, email=$2, course=$3 WHERE id=$4 RETURNING *",
      [name, email, course, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: "Student not found" });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});
app.delete("/api/students/:id", async (req, res, next) => {
  try {
    const { rowCount } = await pool.query("DELETE FROM students WHERE id=$1", [req.params.id]);
    if (!rowCount) return res.status(404).json({ error: "Student not found" });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});