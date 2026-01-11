import { useState, useEffect } from "react";
import {
  addStudent,
  getStudents,
  deleteStudent,
  updateStudent,
} from "../services/studentService";

export default function StudentCrud() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", course: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadStudents();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddOrUpdate = async () => {
    if (!form.name || !form.email || !form.course) return;

    if (editId) {
      await updateStudent(editId, form);
      setEditId(null);
    } else {
      await addStudent(form);
    }

    setForm({ name: "", email: "", course: "" });
    await loadStudents();
  };

  const loadStudents = async () => {
    setStudents(await getStudents());
  };

  const editStudent = (s) => {
    setForm({ name: s.name, email: s.email, course: s.course });
    setEditId(s.id);
  };

  const removeStudent = async (id) => {
    await deleteStudent(id);
    await loadStudents();
  };

  return (
    <div>
      <div className="form-row">
        <label className="form-label">Name</label>
        <input
          className="form-control"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full name"
        />
      </div>

      <div className="form-row">
        <label className="form-label">Email</label>
        <input
          className="form-control"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="email@example.com"
        />
      </div>

      <div className="form-row">
        <label className="form-label">Course</label>
        <input
          className="form-control"
          name="course"
          value={form.course}
          onChange={handleChange}
          placeholder="Course name"
        />
      </div>

      <div className="actions">
        <button className="btn" onClick={handleAddOrUpdate}>
          {editId ? "Update" : "Add"}
        </button>
        <button
          className="btn"
          onClick={() => {
            setForm({ name: "", email: "", course: "" });
            setEditId(null);
          }}
          style={{ background: "rgba(255,255,255,0.06)" }}
        >
          Clear
        </button>
        <button className="btn" onClick={loadStudents} style={{ background: "#e2e8f0", color: "#0f1724" }}>
          Refresh
        </button>
      </div>

      <hr style={{ margin: "1.25rem 0", borderColor: "rgba(255,255,255,0.06)" }} />

      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th className="center-text">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.course}</td>
                <td className="center-text">
                  <button className="btn small" onClick={() => editStudent(s)}>
                    Edit
                  </button>
                  <button
                    className="btn small"
                    onClick={() => removeStudent(s.id)}
                    style={{ marginLeft: "0.5rem", background: "#dc2626" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {students.length === 0 && (
              <tr>
                <td colSpan="4" className="center-text muted">
                  No students yet — add one above
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
