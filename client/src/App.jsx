import { useEffect, useState } from "react";

const empty = { name: "", email: "", course: "" };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(empty);

  async function load() {
    const res = await fetch("/api/students");
    setStudents(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm(empty);
    load();
  }

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <main>
      <h1>Student Management System</h1>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={change} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
        <input name="course" placeholder="Course" value={form.course} onChange={change} required />
        <button>Add Student</button>
      </form>
      <table>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Email</th><th>Course</th></tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td><td>{s.name}</td><td>{s.email}</td><td>{s.course}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}