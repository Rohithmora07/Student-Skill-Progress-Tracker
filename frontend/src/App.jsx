import { useState, useEffect } from 'react';
import { getStudents, createStudent, updateStudent, deleteStudent } from './services/api';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

export default function App() {
  const [students, setStudents]         = useState([]);
  const [editingStudent, setEditing]    = useState(null);
  const [search, setSearch]             = useState('');
  const [filterStatus, setFilter]       = useState('All');
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState('');

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await getStudents();
      setStudents(res.data);
      setError('');
    } catch {
      setError('Cannot connect to backend. Make sure Spring Boot is running on port 8080.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleSubmit = async (formData) => {
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, formData);
        setEditing(null);
      } else {
        await createStudent(formData);
      }
      fetchStudents();
    } catch {
      alert('Failed to save. Check backend connection.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this student?')) return;
    try {
      await deleteStudent(id);
      fetchStudents();
    } catch {
      alert('Failed to delete. Check backend connection.');
    }
  };

  const filtered = students.filter((s) => {
    const q = search.toLowerCase();
    const matchSearch = s.name.toLowerCase().includes(q) ||
                        (s.skills || '').toLowerCase().includes(q) ||
                        (s.email || '').toLowerCase().includes(q);
    const matchStatus = filterStatus === 'All' || s.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const counts = {
    Active:   students.filter(s => s.status === 'Active').length,
    Learning: students.filter(s => s.status === 'Learning').length,
    Placed:   students.filter(s => s.status === 'Placed').length,
  };

  return (
    <div style={s.page}>
      {/* ── Header ── */}
      <header style={s.header}>
        <div style={s.headerInner}>
          <div>
            <h1 style={s.heading}>🎓 Student Skill &amp; Progress Tracker</h1>
            <p style={s.sub}>{students.length} student{students.length !== 1 ? 's' : ''} tracked</p>
          </div>
          <div style={s.statRow}>
            <div style={{ ...s.stat, background: '#bbf7d0', color: '#14532d' }}>
              <span style={s.statNum}>{counts.Active}</span>
              <span style={s.statLabel}>Active</span>
            </div>
            <div style={{ ...s.stat, background: '#fef08a', color: '#713f12' }}>
              <span style={s.statNum}>{counts.Learning}</span>
              <span style={s.statLabel}>Learning</span>
            </div>
            <div style={{ ...s.stat, background: '#bfdbfe', color: '#1e3a8a' }}>
              <span style={s.statNum}>{counts.Placed}</span>
              <span style={s.statLabel}>Placed</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main content ── */}
      <main style={s.main}>

        <StudentForm
          onSubmit={handleSubmit}
          editingStudent={editingStudent}
          onCancel={() => setEditing(null)}
        />

        {/* ── Toolbar ── */}
        <div style={s.toolbar}>
          <input
            style={s.search}
            placeholder="🔍  Search by name, skill or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            style={s.select}
            value={filterStatus}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Learning">Learning</option>
            <option value="Placed">Placed</option>
          </select>
        </div>

        {/* ── Result count ── */}
        {!loading && !error && (
          <p style={s.resultCount}>
            Showing {filtered.length} of {students.length} student{students.length !== 1 ? 's' : ''}
            {filterStatus !== 'All' && ` · ${filterStatus}`}
            {search && ` · "${search}"`}
          </p>
        )}

        {/* ── Error banner ── */}
        {error && (
          <div style={s.errorBox}>
            ⚠️ {error}
          </div>
        )}

        {/* ── List ── */}
        {loading
          ? <p style={s.loading}>Loading students…</p>
          : <StudentList
              students={filtered}
              onEdit={setEditing}
              onDelete={handleDelete}
            />
        }
      </main>
    </div>
  );
}

const s = {
  page:        { minHeight: '100vh', background: '#f1f5f9', fontFamily: 'Inter, system-ui, sans-serif', color: '#0f172a' },
  header:      { background: 'linear-gradient(135deg, #1e40af 0%, #2563eb 100%)', color: '#fff', padding: '28px 0' },
  headerInner: { maxWidth: 1100, margin: '0 auto', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 },
  heading:     { margin: 0, fontSize: 24, fontWeight: 700 },
  sub:         { margin: '4px 0 0', opacity: 0.8, fontSize: 14 },
  statRow:     { display: 'flex', gap: 12 },
  stat:        { borderRadius: 10, padding: '10px 18px', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 64 },
  statNum:     { fontSize: 22, fontWeight: 800, lineHeight: 1 },
  statLabel:   { fontSize: 11, fontWeight: 600, marginTop: 3 },
  main:        { maxWidth: 1100, margin: '0 auto', padding: '28px 24px' },
  toolbar:     { display: 'flex', gap: 12, marginBottom: 12 },
  search:      { flex: 1, padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: 8, fontSize: 14, outline: 'none', fontFamily: 'inherit' },
  select:      { padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: 8, fontSize: 14, background: '#fff', fontFamily: 'inherit', cursor: 'pointer' },
  resultCount: { margin: '0 0 16px', fontSize: 13, color: '#64748b' },
  errorBox:    { background: '#fee2e2', color: '#991b1b', borderRadius: 10, padding: '14px 18px', marginBottom: 20, fontSize: 14 },
  loading:     { textAlign: 'center', color: '#94a3b8', padding: '48px 0' },
};
