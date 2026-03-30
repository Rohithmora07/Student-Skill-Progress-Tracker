import { useState } from 'react';
import PropTypes from 'prop-types';
import AIGuidanceModal from './AIGuidanceModal';

export default function StudentList({ students, onEdit, onDelete }) {
  const [selectedStudent, setSelectedStudent] = useState(null);

  if (students.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '48px 0' }}>
        <p style={{ margin: 0, color: '#9CA3AF' }}>No students found. Add one above!</p>
      </div>
    );
  }

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'Learning': return 'badge-learning';
      case 'Intern': return 'badge-intern';
      case 'Active': return 'badge-active';
      case 'Placed': return 'badge-placed';
      default: return 'badge-active';
    }
  };

  return (
    <div className="students-grid">
      {students.map((st) => {
        const skillList = (st.skills || '').split(',').map(sk => sk.trim()).filter(Boolean);

        return (
          <div key={st.id} className="student-card">
            <div className="card-header">
              <div className="card-info">
                <div className="card-name">{st.name}</div>
                <div className="card-role">{st.role}</div>
              </div>
              <span className={`badge ${getStatusBadgeClass(st.status)}`}>
                {st.status}
              </span>
            </div>

            <div className="card-email">{st.email}</div>

            {skillList.length > 0 && (
              <div className="card-skills">
                {skillList.map(sk => (
                  <span key={sk} className="skill-tag">{sk}</span>
                ))}
              </div>
            )}

            <div className="card-footer">
              <span className="card-date">
                {st.lastUpdated ? new Date(st.lastUpdated).toLocaleDateString() : ''}
              </span>
              <div className="card-actions">
                <button 
                  className="action-btn action-btn-ai" 
                  onClick={() => setSelectedStudent(st)}
                >
                  🤖 AI
                </button>
                <button 
                  className="action-btn" 
                  onClick={() => onEdit(st)}
                >
                  Edit
                </button>
                <button 
                  className="action-btn action-btn-delete"  
                  onClick={() => onDelete(st.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        );
      })}
      {selectedStudent && (
        <AIGuidanceModal
          studentId={selectedStudent.id}
          studentName={selectedStudent.name}
          onClose={() => setSelectedStudent(null)}
        />
      )}
    </div>
  );
}

StudentList.propTypes = {
  students: PropTypes.arrayOf(PropTypes.object).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
