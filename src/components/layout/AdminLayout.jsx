import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function AdminLayout({ children }) {
  const location = useLocation();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const saved = localStorage.getItem('divyagems_admin_sidebar_collapsed');
    return saved === 'true';
  });

  const handleToggleCollapse = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem('divyagems_admin_sidebar_collapsed', String(next));
      return next;
    });
  };

  const isLoginPage = location.pathname === '/login' || 
                      location.pathname === '/forgot-password' ||
                      location.pathname === '/verify-otp' ||
                      location.pathname === '/reset-password';

  if (isLoginPage) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-admin-bg font-sans">
        {children}
      </div>
    );
  }

  return (
    /*
     * Root shell: exactly the viewport height, no overflow.
     * Sidebar + Topbar are always visible; only <main> scrolls.
     */
    <div className="h-screen flex overflow-hidden bg-admin-bg font-sans">

      {/* ── SIDEBAR (sticky by being in the fixed-height flex row) ── */}
      <Sidebar
        isOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
        isCollapsed={isCollapsed}
        onToggleCollapse={handleToggleCollapse}
      />

      {/* ── RIGHT COLUMN: topbar + scrollable main ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* Sticky topbar — stays at top of right column */}
        <Topbar onMenuToggle={() => setMobileSidebarOpen(!mobileSidebarOpen)} />

        {/* Only this area scrolls */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-admin-bg">
          {children}
        </main>
      </div>
    </div>
  );
}
