import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { app } from "../app.js";
import { pool, initDb } from "../db.js";

let server, base, id;
const student = { name: "Test", email: "test@example.com", course: "DevOps" };

const send = (method, path, body) =>
  fetch(base + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });

before(async () => {
  await initDb();
  server = app.listen(0);
  base = `http://localhost:${server.address().port}/api`;
});

after(async () => {
  server.close();
  await pool.end();
});

test("health check returns ok", async () => {
  const res = await send("GET", "/health");
  assert.deepEqual(await res.json(), { status: "ok" });
});

test("rejects a student with missing fields", async () => {
  const res = await send("POST", "/students", { name: "Only name" });
  assert.equal(res.status, 400);
});

test("adds a student", async () => {
  const res = await send("POST", "/students", student);
  assert.equal(res.status, 201);
  id = (await res.json()).id;
});

test("views students", async () => {
  const rows = await (await send("GET", "/students")).json();
  assert.ok(rows.some((s) => s.id === id));
});

test("updates a student", async () => {
  const res = await send("PUT", `/students/${id}`, { ...student, course: "Cloud" });
  assert.equal((await res.json()).course, "Cloud");
});

test("deletes a student", async () => {
  const res = await send("DELETE", `/students/${id}`);
  assert.equal(res.status, 204);
});