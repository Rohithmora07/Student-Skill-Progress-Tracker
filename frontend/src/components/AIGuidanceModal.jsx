import { useState, useEffect } from 'react';
import { getAIGuidance } from '../services/api';

export default function AIGuidanceModal({ studentId, studentName, onClose }) {
  const [guidance, setGuidance] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchGuidance();
  }, [studentId]);

  const fetchGuidance = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await getAIGuidance(studentId);
      setGuidance(res.data);
    } catch (err) {
      setError('Failed to fetch AI guidance. Make sure all student metrics are set.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const categoryEmoji = {
    Learning: '📚',
    Intern: '🚀',
    Active: '⭐',
  };

  if (loading) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <div className="modal-loading">
            <p>Analyzing {studentName}'s profile...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <div className="modal-error">
            <p>{error}</p>
            <button className="modal-error-btn" onClick={fetchGuidance}>Retry</button>
          </div>
        </div>
      </div>
    );
  }

  if (!guidance) return null;

  const getCategoryClassName = (category) => {
    switch(category) {
      case 'Learning': return 'category-learning';
      case 'Intern': return 'category-intern';
      case 'Active': return 'category-active';
      default: return 'category-active';
    }
  };

  const emoji = categoryEmoji[guidance.category] || '🤖';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <h2 className="modal-title">🤖 AI Career Guidance</h2>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>

        {/* Content */}
        <div className="modal-content">
          {/* Category Badge */}
          <div className={`category-box ${getCategoryClassName(guidance.category)}`}>
            <div className="category-emoji">{emoji}</div>
            <div className="category-title">
              {guidance.category} Level
            </div>
            <div className="category-subtitle">
              Weighted Score: {guidance.weightedScore.toFixed(1)}/100
            </div>
          </div>

          {/* Metrics Progress Graph */}
          <MetricsGraph metrics={guidance.metrics} />

          {/* Encouraging Message */}
          <div className="message-box">
            <p className="message-text">{guidance.message}</p>
          </div>

          {/* Companies Section */}
          <div className="companies-section">
            <h3 className="companies-title">💼 Your Opportunities & Next Steps:</h3>
            <ul className="companies-list">
              {guidance.companies.map((company, idx) => (
                <li key={idx} className="company-item">{company}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button className="btn btn-primary btn-sm" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

function MetricsGraph({ metrics }) {
  const metricsList = [
    { name: 'Technical Skills', value: metrics.skillScore, icon: '💻', color: '#3b82f6' },
    { name: 'Project Experience', value: metrics.projectCount, icon: '📂', color: '#8b5cf6' },
    { name: 'Problem Solving', value: metrics.problemSolvingScore, icon: '🧩', color: '#ec4899' },
    { name: 'Logical Thinking', value: metrics.logicalScore, icon: '🧠', color: '#f59e0b' },
  ];

  const weights = [0.30, 0.25, 0.25, 0.20];

  return (
    <div className="metrics-graph">
      <h4 className="graph-title">📊 Performance Metrics Breakdown</h4>
      <div className="metrics-row">
        {metricsList.map((metric, idx) => (
          <div key={idx} className="metric-block">
            <div className="metric-icon">{metric.icon}</div>
            <div className="metric-name">{metric.name}</div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${metric.value}%`,
                  backgroundColor: metric.color,
                }}
              ></div>
            </div>
            <div className="metric-display-value">{metric.value}</div>
            <div className="metric-weight-label">Weight: {(weights[idx] * 100).toFixed(0)}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}
