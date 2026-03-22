import React from 'react';

export const RevenueWidget: React.FC = () => {
  const currentRevenue = 2450;
  const goal = 4000;
  const percentage = (currentRevenue / goal) * 100;

  return (
    <div className="compound-card">
      <h3 className="card-title">📈 Ingresos del Mes</h3>
      <div style={{ textAlign: 'center', padding: '10px 0' }}>
        <h2 style={{ fontSize: '2.2rem', marginBottom: '5px' }}>${currentRevenue}</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Meta: ${goal}</p>
        
        {/* Barra de progreso */}
        <div style={{ width: '100%', background: '#e2e8f0', height: '8px', borderRadius: '4px', marginTop: '15px', overflow: 'hidden' }}>
          <div style={{ width: `${percentage}%`, background: 'var(--accent-color)', height: '100%', transition: '0.5s ease-in-out' }}></div>
        </div>
        <p style={{ marginTop: '10px', fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>
          {percentage.toFixed(0)}% de la meta alcanzada
        </p>
      </div>
    </div>
  );
};