import { useState, useEffect } from 'react';

const EMPTY = { name: '', role: 'student', skills: '', status: 'Active', email: '' };

export default function StudentForm({ onSubmit, editingStudent, onCancel }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    setForm(editingStudent || EMPTY);
  }, [editingStudent]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm(EMPTY);
  };

  return (
    <form onSubmit={handleSubmit} style={s.form}>
      <h3 style={s.title}>{editingStudent ? '✏️ Edit Student' : '➕ Add New Student'}</h3>

      <div style={s.row}>
        <input style={s.input} name="name"  placeholder="Full Name" value={form.name}  onChange={handleChange} required />
        <input style={s.input} name="email" placeholder="Email"     value={form.email} onChange={handleChange} required type="email" />
      </div>

      <div style={s.row}>
        <select style={s.input} name="role" value={form.role} onChange={handleChange}>
          <option value="student">Student</option>
          <option value="intern">Intern</option>
        </select>
        <select style={s.input} name="status" value={form.status} onChange={handleChange}>
          <option value="Active">Active</option>
          <option value="Learning">Learning</option>
          <option value="Placed">Placed</option>
        </select>
      </div>

      <input
        style={{ ...s.input, width: '100%', boxSizing: 'border-box' }}
        name="skills"
        placeholder="Skills (e.g. Java, React, SQL)"
        value={form.skills}
        onChange={handleChange}
      />

      <div style={s.btnRow}>
        <button type="submit" style={s.btnPrimary}>
          {editingStudent ? 'Update Student' : 'Add Student'}
        </button>
        {editingStudent && (
          <button type="button" style={s.btnSecondary} onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

const s = {
  form:        { background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 12, padding: '20px 24px', marginBottom: 28 },
  title:       { margin: '0 0 16px', fontSize: 17, fontWeight: 700, color: '#1e293b' },
  row:         { display: 'flex', gap: 12, marginBottom: 12 },
  input:       { flex: 1, padding: '9px 12px', border: '1px solid #cbd5e1', borderRadius: 8, fontSize: 14, outline: 'none', fontFamily: 'inherit' },
  btnRow:      { display: 'flex', gap: 10, marginTop: 16 },
  btnPrimary:  { padding: '10px 24px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, cursor: 'pointer', fontWeight: 600 },
  btnSecondary:{ padding: '10px 24px', background: '#e2e8f0', color: '#475569', border: 'none', borderRadius: 8, fontSize: 14, cursor: 'pointer' },
};
