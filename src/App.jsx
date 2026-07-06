import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import AdminLayout from './components/layout/AdminLayout';
import AdminRoutes from './routes/AdminRoutes';

import './App.css';

function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <AdminLayout>
          <AdminRoutes />
        </AdminLayout>
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
