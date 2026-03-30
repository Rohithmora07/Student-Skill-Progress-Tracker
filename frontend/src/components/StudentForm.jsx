import { useState, useEffect } from 'react';

const EMPTY = { 
  name: '', 
  role: 'student', 
  skills: '', 
  email: '',
  skillScore: 50, 
  projectCount: 0, 
  problemSolvingScore: 50, 
  logicalScore: 50,
  status: 'Active'
};

export default function StudentForm({ onSubmit, editingStudent, onCancel }) {
  const [form, setForm] = useState(EMPTY);
  const [showMetrics, setShowMetrics] = useState(false);

  useEffect(() => {
    setForm(editingStudent || EMPTY);
  }, [editingStudent]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm(EMPTY);
    setShowMetrics(false);
  };

  return (
    <form onSubmit={handleSubmit} className="student-form">
      <h3 className="form-title">{editingStudent ? '✏️ Edit Student' : '➕ Add New Student'}</h3>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input 
            className="form-input" 
            name="name"  
            placeholder="Enter student name" 
            value={form.name}  
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input 
            className="form-input" 
            name="email" 
            placeholder="student@example.com"     
            value={form.email} 
            onChange={handleChange} 
            required 
            type="email" 
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Role</label>
          <select className="form-input" name="role" value={form.role} onChange={handleChange}>
            <option value="student">Student</option>
            <option value="intern">Intern</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Status</label>
          <select className="form-input" name="status" value={form.status} onChange={handleChange}>
            <option value="Active">Active</option>
            <option value="Learning">Learning</option>
            <option value="Placed">Placed</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Skills</label>
        <input
          className="form-input"
          name="skills"
          placeholder="e.g. Java, React, SQL, Python"
          value={form.skills}
          onChange={handleChange}
        />
      </div>

      {/* AI Classification Metrics */}
      <div className="metrics-section">
        <button
          type="button"
          className="metrics-toggle"
          onClick={() => setShowMetrics(!showMetrics)}
        >
          {showMetrics ? '▼' : '▶'} 🤖 AI Metrics (Auto-calculates level)
        </button>

        {showMetrics && (
          <div className="metrics-grid">
            <div className="metric-row">
              <label className="metric-label">
                💻 Skill Score (0-100)
                <span className="metric-value">{form.skillScore}</span>
              </label>
              <input
                type="range"
                name="skillScore"
                min="0"
                max="100"
                value={form.skillScore}
                onChange={handleChange}
                className="metric-slider"
              />
              <small className="metric-hint">Technical proficiency level</small>
            </div>

            <div className="metric-row">
              <label className="metric-label">
                📂 Project Count (0-100)
                <span className="metric-value">{form.projectCount}</span>
              </label>
              <input
                type="range"
                name="projectCount"
                min="0"
                max="100"
                value={form.projectCount}
                onChange={handleChange}
                className="metric-slider"
              />
              <small className="metric-hint">Experience (100 = 10+ projects)</small>
            </div>

            <div className="metric-row">
              <label className="metric-label">
                🧩 Problem Solving (0-100)
                <span className="metric-value">{form.problemSolvingScore}</span>
              </label>
              <input
                type="range"
                name="problemSolvingScore"
                min="0"
                max="100"
                value={form.problemSolvingScore}
                onChange={handleChange}
                className="metric-slider"
              />
              <small className="metric-hint">Complex problem resolution</small>
            </div>

            <div className="metric-row">
              <label className="metric-label">
                🧠 Logical Thinking (0-100)
                <span className="metric-value">{form.logicalScore}</span>
              </label>
              <input
                type="range"
                name="logicalScore"
                min="0"
                max="100"
                value={form.logicalScore}
                onChange={handleChange}
                className="metric-slider"
              />
              <small className="metric-hint">Reasoning capacity</small>
            </div>
          </div>
        )}
      </div>

      <div className="form-button-row">
        <button type="submit" className="form-button-primary">
          {editingStudent ? 'Update Student' : 'Add Student'}
        </button>
        {editingStudent && (
          <button type="button" className="form-button-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
