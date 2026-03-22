import React from 'react';

export const Spinner: React.FC = () => {
  return (
    <div className="spinner-container">
      <div className="loading-spinner"></div>
      <p>Cargando datos de ZenFlow...</p>
    </div>
  );
};