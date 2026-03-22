import React from 'react';

interface SidebarProps {
  onNavigate: (tab: string) => void;
  activeTab: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ onNavigate, activeTab }) => {
  const menuItems = [
    { id: 'clases', label: 'Clases del Día', icon: '📅' },
    { id: 'alumnos', label: 'Mis Alumnos', icon: '👥' },
    { id: 'instructores', label: 'Instructores', icon: '🧘' },
    { id: 'ingresos', label: 'Reporte de Ingresos', icon: '📊' },
    { id: 'configuracion', label: 'Configuración', icon: '⚙️' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo" style={{ fontSize: '1.5rem', marginBottom: '2rem', textAlign: 'center' }}>
        🧘 <span style={{ fontWeight: 'bold', color: 'var(--accent-color)' }}>ZenFlow</span>
      </div>
      <nav>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {menuItems.map((item) => (
            <li 
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                padding: '12px 15px',
                marginBottom: '8px',
                borderRadius: '8px',
                cursor: 'pointer',
                backgroundColor: activeTab === item.id ? 'var(--accent-color)' : 'transparent',
                color: activeTab === item.id ? '#fff' : 'var(--text-main)',
                transition: '0.3s'
              }}
            >
              <span style={{ marginRight: '10px' }}>{item.icon}</span>
              {item.label}
            </li>
          ))}
        </ul>
      </nav>
      <div style={{ marginTop: 'auto', fontSize: '0.8rem', opacity: 0.7 }}>
        Admin: Johan Castro
      </div>
    </aside>
  );
};