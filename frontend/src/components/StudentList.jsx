const STATUS_STYLE = {
  Active:   { bg: '#dcfce7', color: '#166534' },
  Learning: { bg: '#fef9c3', color: '#854d0e' },
  Placed:   { bg: '#dbeafe', color: '#1e40af' },
};

export default function StudentList({ students, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <div style={s.empty}>
        <p style={{ margin: 0, color: '#94a3b8' }}>No students found. Add one above!</p>
      </div>
    );
  }

  return (
    <div style={s.grid}>
      {students.map((st) => {
        const badge = STATUS_STYLE[st.status] || { bg: '#f1f5f9', color: '#475569' };
        const skillList = (st.skills || '').split(',').map(sk => sk.trim()).filter(Boolean);

        return (
          <div key={st.id} style={s.card}>
            <div style={s.cardTop}>
              <div>
                <div style={s.name}>{st.name}</div>
                <div style={s.role}>{st.role}</div>
              </div>
              <span style={{ ...s.badge, background: badge.bg, color: badge.color }}>
                {st.status}
              </span>
            </div>

            <div style={s.email}>{st.email}</div>

            {skillList.length > 0 && (
              <div style={s.chips}>
                {skillList.map(sk => (
                  <span key={sk} style={s.chip}>{sk}</span>
                ))}
              </div>
            )}

            <div style={s.footer}>
              <span style={s.date}>
                {st.lastUpdated ? new Date(st.lastUpdated).toLocaleDateString() : ''}
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button style={s.editBtn} onClick={() => onEdit(st)}>Edit</button>
                <button style={s.delBtn}  onClick={() => onDelete(st.id)}>Delete</button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const s = {
  grid:    { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 18 },
  empty:   { textAlign: 'center', padding: '48px 0' },
  card:    { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 14, padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' },
  cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' },
  name:    { fontWeight: 700, fontSize: 16, color: '#0f172a' },
  role:    { fontSize: 12, color: '#64748b', marginTop: 2, textTransform: 'capitalize' },
  badge:   { fontSize: 11, fontWeight: 700, borderRadius: 20, padding: '3px 10px', whiteSpace: 'nowrap' },
  email:   { fontSize: 13, color: '#334155' },
  chips:   { display: 'flex', flexWrap: 'wrap', gap: 6 },
  chip:    { background: '#eff6ff', color: '#1d4ed8', fontSize: 11, borderRadius: 6, padding: '3px 9px', fontWeight: 500 },
  footer:  { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  date:    { fontSize: 11, color: '#94a3b8' },
  editBtn: { padding: '5px 14px', background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: 6, fontSize: 12, cursor: 'pointer', color: '#334155' },
  delBtn:  { padding: '5px 14px', background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: 6, fontSize: 12, cursor: 'pointer', color: '#b91c1c' },
};
