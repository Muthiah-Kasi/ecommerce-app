import React, { useState } from 'react';
import AdminApp from './AdminApp';
import StoreApp from './StoreApp';

export default function App() {
  // views: 'store' | 'admin'
  const [view, setView] = useState('store');

  const handleAdminClick = () => {
    setView('admin');
  };

  const handleExitAdmin = () => {
    setView('store');
  };

  return (
    <div>
      {view === 'store' ? (
        <StoreApp onAdminClick={handleAdminClick} />
      ) : (
        <AdminApp onExit={handleExitAdmin} />
      )}
    </div>
  );
}
