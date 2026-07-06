import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Layers, 
  ShoppingCart, 
  Users, 
  Star, 
  ChevronLeft,
  ChevronRight,
  User,
  LogOut
} from 'lucide-react';
import { cn } from '../../utils/classNames';
import logo from '../../assets/logo.png';

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Products', path: '/products', icon: Package },
  { label: 'Categories', path: '/categories', icon: Layers },
  { label: 'Orders', path: '/orders', icon: ShoppingCart },
  { label: 'Users', path: '/users', icon: Users },
  { label: 'Reviews', path: '/reviews', icon: Star },
  { label: 'Profile', path: '/profile', icon: User },
];

export default function Sidebar({ isOpen, onClose, isCollapsed, onToggleCollapse }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('divyagems_admin_auth');
    navigate('/login');
  };

  const isLinkActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div 
          onClick={onClose} 
          className="fixed inset-0 bg-gray-500/75 z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar container */}
      <aside className={cn(
        // Mobile: fixed overlay panel
        // Desktop: participates in flex row, fills h-screen shell naturally
        "fixed inset-y-0 left-0 z-50 flex flex-col bg-white border-r border-admin-border transition-all duration-300",
        "lg:relative lg:inset-y-auto lg:left-auto lg:z-auto lg:h-full lg:translate-x-0 lg:flex-shrink-0",
        isOpen ? "translate-x-0" : "-translate-x-full",
        isCollapsed ? "w-[76px]" : "w-[260px]"
      )}>
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-3 border-b border-admin-border bg-white flex-shrink-0">
          <Link to="/" className="flex items-center justify-center overflow-hidden select-none flex-1 min-w-0">
            {isCollapsed ? (
              /* Collapsed: show logo as a small square icon crop */
              <img
                src={logo}
                alt="Divya Gems"
                className="h-9 w-9 object-cover object-left rounded-md"
              />
            ) : (
              /* Expanded: full logo, contain within header height */
              <img
                src={logo}
                alt="Divya Gems"
                className="h-10 w-auto max-w-full object-contain"
              />
            )}
          </Link>

          {/* Collapse toggle (desktop only) */}
          <button
            onClick={onToggleCollapse}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden lg:flex flex-shrink-0 ml-2 p-1.5 rounded-lg hover:bg-admin-bg text-admin-text-secondary hover:text-admin-text-primary border border-admin-border"
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto no-scrollbar flex flex-col justify-between">
          <div className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isLinkActive(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  title={isCollapsed ? item.label : undefined}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors group relative",
                    active 
                      ? "bg-admin-brand-light text-admin-brand" 
                      : "text-admin-text-secondary hover:bg-admin-bg hover:text-admin-text-primary"
                  )}
                >
                  <Icon className={cn(
                    "h-5 w-5 flex-shrink-0",
                    active ? "text-admin-brand" : "text-admin-text-secondary group-hover:text-admin-text-primary"
                  )} />
                  {!isCollapsed && (
                    <span className="truncate">{item.label}</span>
                  )}
                  {/* Active indicator bar */}
                  {active && (
                    <span className="absolute left-0 top-2 bottom-2 w-1 rounded bg-admin-brand" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Log Out button */}
          <button
            type="button"
            onClick={handleLogout}
            title={isCollapsed ? "Log Out" : undefined}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 text-sm font-bold rounded-lg transition-colors group relative cursor-pointer text-admin-text-secondary hover:bg-admin-danger-bg hover:text-admin-danger w-full text-left mt-auto"
            )}
          >
            <LogOut className="h-5 w-5 flex-shrink-0 text-admin-text-secondary group-hover:text-admin-danger" />
            {!isCollapsed && (
              <span className="truncate">Log Out</span>
            )}
          </button>
        </nav>

        {/* Footer info */}
        <div className="p-4 border-t border-admin-border bg-white flex items-center gap-3 flex-shrink-0 overflow-hidden">
          <div className="h-9 w-9 rounded-full bg-admin-brand-light flex items-center justify-center font-bold text-admin-brand flex-shrink-0">
            A
          </div>
          {!isCollapsed && (
            <div className="truncate">
              <div className="text-sm font-semibold text-admin-text-primary truncate">Admin Panel</div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
