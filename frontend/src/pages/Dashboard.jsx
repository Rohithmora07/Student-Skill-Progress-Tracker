import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { getStudents, createStudent, updateStudent, deleteStudent } from '../services/api';
import { authService } from '../services/authService';
import StudentForm from '../components/StudentForm';
import StudentList from '../components/StudentList';

export default function Dashboard({ setIsAuthenticated }) {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const user = authService.getUser();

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
        setEditingStudent(null);
      } else {
        await createStudent(formData);
      }
      fetchStudents();
    } catch {
      alert('Failed to save. Check backend connection.');
    }
  };

  const handleDelete = async (id) => {
    if (!globalThis.confirm('Delete this student?')) return;
    try {
      await deleteStudent(id);
      fetchStudents();
    } catch {
      alert('Failed to delete. Check backend connection.');
    }
  };

  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    navigate('/login');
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
    <div className="dashboard">
      {/* ── Header ── */}
      <header className="dashboard-header">
        <div className="header-container">
          <div className="header-left">
            <h1 className="header-title">🎓 Student Tracker</h1>
            <p className="header-subtitle">{students.length} student{students.length === 1 ? '' : 's'} tracked</p>
          </div>
          <div className="header-right">
            <div className="stats-row">
              <div className="stat-card stat-card-active">
                <span className="stat-card-value">{counts.Active}</span>
                <span className="stat-card-label">Active</span>
              </div>
              <div className="stat-card stat-card-learning">
                <span className="stat-card-value">{counts.Learning}</span>
                <span className="stat-card-label">Learning</span>
              </div>
              <div className="stat-card stat-card-placed">
                <span className="stat-card-value">{counts.Placed}</span>
                <span className="stat-card-label">Placed</span>
              </div>
            </div>
            <div className="user-section">
              <span className="user-name">👤 {user?.name || 'User'}</span>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="dashboard-main">

        <StudentForm
          onSubmit={handleSubmit}
          editingStudent={editingStudent}
          onCancel={() => setEditingStudent(null)}
        />

        {/* ── Toolbar ── */}
        <div className="dashboard-toolbar">
          <input
            className="toolbar-search"
            placeholder="🔍 Search by name, skill or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="toolbar-select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Learning">Learning</option>
            <option value="Placed">Placed</option>
          </select>
        </div>

        {/* ── Result count ── */}
        {!loading && !error && (
          <p className="result-count">
            Showing {filtered.length} of {students.length} student{students.length !== 1 ? 's' : ''}
            {filterStatus !== 'All' && ` · ${filterStatus}`}
            {search && ` · "${search}"`}
          </p>
        )}

        {/* ── Error banner ── */}
        {error && (
          <div className="error-box">
            ⚠️ {error}
          </div>
        )}

        {/* ── List ── */}
        {loading
          ? <p className="loading-message">Loading students…</p>
          : <StudentList
              students={filtered}
              onEdit={setEditingStudent}
              onDelete={handleDelete}
            />
        }
      </main>
    </div>
  );
}

Dashboard.propTypes = {
  setIsAuthenticated: PropTypes.func.isRequired,
};
