import React from 'react';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import { StaffProvider } from './context/StaffContext';

function App() {
  return (
    <StaffProvider>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
        <Header />
        <Dashboard />
      </div>
    </StaffProvider>
  );
}

export default App;