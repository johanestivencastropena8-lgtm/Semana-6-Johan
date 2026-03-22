import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <div>
        <h1>ZenFlow Studio 5.0</h1>
        <p style={{ color: 'var(--text-muted)' }}>Panel de Control - Centro de Yoga</p>
      </div>
      <button className="btn-theme" onClick={toggleTheme}>
        {theme === 'light' ? '🌙 Modo Oscuro' : '☀️ Modo Claro'}
      </button>
    </header>
  );
};