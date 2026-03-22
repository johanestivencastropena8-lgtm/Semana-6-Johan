import React, { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { ClassesWidget } from './components/widgets/ClassesWidget';
import { MembersWidget } from './components/widgets/MembersWidget';
import { RevenueWidget } from './components/widgets/RevenueWidget';
import "./App.css";

const App: React.FC = () => {
  // Estado para saber qué pestaña está activa
  const [activeTab, setActiveTab] = useState('clases');

  // Función para renderizar el contenido dinámico
  const renderContent = () => {
    switch (activeTab) {
      case 'clases':
        return <ClassesWidget />;
      case 'alumnos':
        return <MembersWidget />;
      case 'ingresos':
        return <RevenueWidget />;
      case 'configuracion':
        return <div className="compound-card"><h2>Configuración del Estudio</h2><p>Ajustes de perfil y sistema.</p></div>;
      default:
        return <ClassesWidget />;
    }
  };

  return (
    <ThemeProvider>
      <div className="app-layout">
        {/* Pasamos la función para cambiar de pestaña al Sidebar */}
        <Sidebar onNavigate={setActiveTab} activeTab={activeTab} />
        
        <div className="main-content">
          <Header />
          <main className="dashboard-grid">
            <div className="widgets-container">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default App;