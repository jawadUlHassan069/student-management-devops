import { useEffect, useState } from "react";

const empty = { name: "", email: "", course: "" };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  async function load() {
    const res = await fetch("/api/students");
    setStudents(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    await fetch(editId ? `/api/students/${editId}` : "/api/students", {
      method: editId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setEditId(null);
    setForm(empty);
    load();
  }

  function startEdit(s) {
    setEditId(s.id);
    setForm({ name: s.name, email: s.email, course: s.course });
  }

  async function remove(id) {
    await fetch(`/api/students/${id}`, { method: "DELETE" });
    load();
  }

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <main>
      <h1>🎓 Student Management System <small>v2.0</small></h1>
      <p>Total students: <b>{students.length}</b></p>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={change} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
        <input name="course" placeholder="Course" value={form.course} onChange={change} required />
        <button>{editId ? "Update Student" : "Add Student"}</button>
      </form>
      <table>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Email</th><th>Course</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td><td>{s.name}</td><td>{s.email}</td><td>{s.course}</td>
              <td>
                <button onClick={() => startEdit(s)}>Edit</button>
                <button onClick={() => remove(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}