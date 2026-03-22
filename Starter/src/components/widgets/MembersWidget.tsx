import React from 'react';

const members = [
  { id: 'm1', name: 'Laura Méndez', plan: 'Anual', status: 'En clase' },
  { id: 'm2', name: 'David Vera', plan: 'Mensual', status: 'Activo' },
  { id: 'm3', name: 'Carla Ruiz', plan: 'Trial', status: 'Nuevo' },
];

export const MembersWidget: React.FC = () => {
  return (
    <div className="compound-card">
      <h3 className="card-title">👥 Alumnos Recientes</h3>
      {members.map(member => (
        <div key={member.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <div>
            <p style={{ fontWeight: '600' }}>{member.name}</p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Plan: {member.plan}</p>
          </div>
          <span style={{ 
            fontSize: '0.75rem', 
            padding: '4px 8px', 
            borderRadius: '20px', 
            background: member.status === 'En clase' ? '#dcfce7' : '#f1f5f9',
            color: member.status === 'En clase' ? '#166534' : '#64748b'
          }}>
            {member.status}
          </span>
        </div>
      ))}
    </div>
  );
};