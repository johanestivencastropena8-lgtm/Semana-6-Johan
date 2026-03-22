import React from 'react';

const yogaClasses = [
  { id: 1, name: 'Vinyasa Flow', time: '08:00 AM', instructor: 'Elena Ross', level: 'Intermedio' },
  { id: 2, name: 'Hatha Principiantes', time: '10:30 AM', instructor: 'Marcos Gil', level: 'Básico' },
  { id: 3, name: 'Yin Yoga', time: '05:00 PM', instructor: 'Sofía Paz', level: 'Todos' },
];

export const ClassesWidget: React.FC = () => {
  return (
    <div className="compound-card">
      <h3 className="card-title">🧘 Clases de Hoy</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {yogaClasses.map(cls => (
          <div key={cls.id} style={{ paddingBottom: '8px', borderBottom: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
              <span>{cls.name}</span>
              <span style={{ color: 'var(--accent-color)' }}>{cls.time}</span>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{cls.instructor} • {cls.level}</p>
          </div>
        ))}
      </div>
    </div>
  );
};