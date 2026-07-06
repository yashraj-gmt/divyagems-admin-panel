import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
  Menu, Bell, User, Search, ChevronRight,
  Package, Layers, ShoppingCart, Users, Star,
  LayoutDashboard, Upload, X,
} from 'lucide-react';
import { cn } from '../../utils/classNames';
import NotificationDropdown from './NotificationDropdown';
import { notificationService } from '../../services/notificationService';

// ─── Static searchable pages / sections ───────────────────────────────────────
const STATIC_PAGES = [
  { label: 'Dashboard',       path: '/',                  icon: LayoutDashboard, category: 'Pages' },
  { label: 'Products',        path: '/products',          icon: Package,          category: 'Pages' },
  { label: 'Add Product',     path: '/products/create',   icon: Package,          category: 'Pages' },
  { label: 'Bulk Import',     path: '/products/import',   icon: Upload,           category: 'Pages' },
  { label: 'Categories',      path: '/categories',        icon: Layers,           category: 'Pages' },
  { label: 'Orders',          path: '/orders',            icon: ShoppingCart,     category: 'Pages' },
  { label: 'Users',           path: '/users',             icon: Users,            category: 'Pages' },
  { label: 'Reviews',         path: '/reviews',           icon: Star,             category: 'Pages' },
];

// Mock products for demo — replace with a real API call / Zustand store lookup
const MOCK_PRODUCTS = [
  { id: 1,  name: 'Amethyst Cluster',      sku: 'AM-CL-01', path: '/products/1/edit' },
  { id: 2,  name: 'Black Tourmaline Log',  sku: 'BT-LG-06', path: '/products/2/edit' },
  { id: 3,  name: 'Citrine Tumbled Stones',sku: 'CT-TS-04', path: '/products/3/edit' },
  { id: 4,  name: 'Clear Quartz Point',    sku: 'CL-PT-03', path: '/products/4/edit' },
  { id: 5,  name: 'Rose Quartz Sphere',    sku: 'RQ-SP-02', path: '/products/5/edit' },
  { id: 6,  name: 'Lapis Lazuli Raw',      sku: 'LL-RW-07', path: '/products/6/edit' },
  { id: 7,  name: 'Selenite Wand',         sku: 'SE-WD-08', path: '/products/7/edit' },
];

function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

function highlight(text, query) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-admin-accent/20 text-admin-brand font-bold rounded px-0.5">
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  );
}

export default function Topbar({ onMenuToggle }) {
  const location  = useLocation();
  const navigate  = useNavigate();
  const [query, setQuery]       = useState('');
  const [open, setOpen]         = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const inputRef  = useRef(null);
  const panelRef  = useRef(null);
  const debouncedQ = useDebounce(query, 200);

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const bellRef = useRef(null);

  const fetchNotifications = useCallback(async () => {
    try {
      const data = await notificationService.getAll();
      setNotifications(data);
      const count = await notificationService.getUnreadCount();
      setUnreadCount(count);
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications, location.pathname]);

  const handleMarkRead = async (id) => {
    try {
      await notificationService.markAsRead(id);
      fetchNotifications();
    } catch (e) {
      console.error(e);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await notificationService.markAllAsRead();
      fetchNotifications();
    } catch (e) {
      console.error(e);
    }
  };

  // ─── Build results ──────────────────────────────────────────────────────────
  const results = React.useMemo(() => {
    const q = debouncedQ.trim().toLowerCase();
    if (!q) return [];

    const pages = STATIC_PAGES
      .filter(p => p.label.toLowerCase().includes(q))
      .map(p => ({ ...p, resultType: 'page' }));

    const products = MOCK_PRODUCTS
      .filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      )
      .slice(0, 5)
      .map(p => ({ ...p, category: 'Products', resultType: 'product', icon: Package }));

    return [...pages, ...products];
  }, [debouncedQ]);

  // Group results by category
  const grouped = React.useMemo(() => {
    const map = {};
    results.forEach(r => {
      if (!map[r.category]) map[r.category] = [];
      map[r.category].push(r);
    });
    return map;
  }, [results]);

  // Flat list for keyboard nav
  const flat = results;

  // ─── Close on outside click ─────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e) => {
      if (
        panelRef.current && !panelRef.current.contains(e.target) &&
        inputRef.current  && !inputRef.current.contains(e.target)
      ) {
        setOpen(false);
        setActiveIdx(-1);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // ─── Keyboard navigation ────────────────────────────────────────────────────
  const handleKeyDown = (e) => {
    if (!open) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx(i => Math.min(i + 1, flat.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && activeIdx >= 0) {
      e.preventDefault();
      navigateTo(flat[activeIdx].path);
    } else if (e.key === 'Escape') {
      setOpen(false);
      setActiveIdx(-1);
      inputRef.current?.blur();
    }
  };

  const navigateTo = (path) => {
    navigate(path);
    setQuery('');
    setOpen(false);
    setActiveIdx(-1);
    inputRef.current?.blur();
  };

  // ─── Breadcrumbs ────────────────────────────────────────────────────────────
  const breadcrumbs = () => {
    const paths = location.pathname.split('/').filter(Boolean);
    if (paths.length === 0) {
      return <span className="text-sm font-semibold text-admin-text-primary">Dashboard</span>;
    }
    return (
      <div className="flex items-center gap-1.5 text-xs font-medium text-admin-text-secondary">
        <Link to="/" className="hover:text-admin-brand transition-colors">Admin</Link>
        {paths.map((p, idx) => {
          const pathUrl    = `/${paths.slice(0, idx + 1).join('/')}`;
          const isLast     = idx === paths.length - 1;
          const displayLabel = p.charAt(0).toUpperCase() + p.slice(1).replace(/-/g, ' ');
          return (
            <React.Fragment key={`${p}-${idx}`}>
              <ChevronRight className="h-3.5 w-3.5 text-admin-text-disabled" />
              {isLast ? (
                <span className="text-admin-text-primary font-semibold truncate max-w-[120px] sm:max-w-none">
                  {displayLabel}
                </span>
              ) : (
                <Link to={pathUrl} className="hover:text-admin-brand transition-colors truncate max-w-[100px] sm:max-w-none">
                  {displayLabel}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  };

  // ─── Flat index counter for keyboard tracking across groups ─────────────────
  let flatIdx = -1;

  return (
    <header className="h-16 border-b border-admin-border bg-white flex items-center justify-between px-4 sm:px-6 flex-shrink-0 z-40">

      {/* Left: hamburger + breadcrumb */}
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <button
          onClick={onMenuToggle}
          aria-label="Toggle navigation menu"
          className="p-2 rounded-lg hover:bg-admin-bg text-admin-text-secondary hover:text-admin-text-primary lg:hidden flex-shrink-0"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="hidden sm:block min-w-0">{breadcrumbs()}</div>
      </div>

      {/* ── Global Search ── */}
      <div className="hidden md:flex flex-1 max-w-sm mx-6 relative">
        {/* Input */}
        <div className="relative w-full">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
            <Search className="h-4 w-4 text-admin-text-secondary" />
          </div>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); setActiveIdx(-1); }}
            onFocus={() => { if (query) setOpen(true); }}
            onKeyDown={handleKeyDown}
            placeholder="Search products, pages…"
            aria-label="Global search"
            aria-autocomplete="list"
            aria-expanded={open && results.length > 0}
            className="block w-full rounded-lg border border-admin-border bg-admin-bg py-2 pl-10 pr-9 text-sm text-admin-text-primary placeholder-admin-text-disabled focus:border-admin-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-admin-brand/20 transition-all"
          />
          {query && (
            <button
              onClick={() => { setQuery(''); setOpen(false); inputRef.current?.focus(); }}
              aria-label="Clear search"
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-admin-text-disabled hover:text-admin-text-secondary transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Dropdown results */}
        {open && query.trim() && (
          <div
            ref={panelRef}
            className="absolute top-full left-0 right-0 mt-2 bg-admin-surface border border-admin-border rounded-xl shadow-xl overflow-hidden z-50"
            role="listbox"
          >
            {results.length === 0 ? (
              <div className="px-4 py-6 text-center">
                <Search className="h-8 w-8 text-admin-text-disabled mx-auto mb-2" />
                <p className="text-sm font-medium text-admin-text-secondary">No results for "<span className="text-admin-text-primary">{query}</span>"</p>
              </div>
            ) : (
              <div className="max-h-80 overflow-y-auto no-scrollbar py-1">
                {Object.entries(grouped).map(([category, items]) => (
                  <div key={category}>
                    {/* Category header */}
                    <div className="px-3 pt-3 pb-1">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-admin-text-disabled">
                        {category}
                      </span>
                    </div>
                    {/* Items */}
                    {items.map((item) => {
                      flatIdx++;
                      const idx = flatIdx;
                      const Icon = item.icon;
                      const isActive = activeIdx === idx;

                      return (
                        <button
                          key={`${category}-${item.path}-${idx}`}
                          role="option"
                          aria-selected={isActive}
                          onMouseEnter={() => setActiveIdx(idx)}
                          onClick={() => navigateTo(item.path)}
                          className={cn(
                            'w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors',
                            isActive ? 'bg-admin-brand-light' : 'hover:bg-admin-bg'
                          )}
                        >
                          <span className={cn(
                            'flex-shrink-0 rounded-md p-1.5',
                            isActive ? 'bg-admin-brand/10' : 'bg-admin-bg'
                          )}>
                            <Icon className={cn('h-3.5 w-3.5', isActive ? 'text-admin-brand' : 'text-admin-text-secondary')} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className={cn('text-sm font-semibold truncate', isActive ? 'text-admin-brand' : 'text-admin-text-primary')}>
                              {highlight(item.name || item.label, query)}
                            </p>
                            {item.sku && (
                              <p className="text-xs font-mono text-admin-text-disabled truncate">{item.sku}</p>
                            )}
                          </div>
                          {isActive && (
                            <span className="flex-shrink-0 text-[10px] font-bold text-admin-brand bg-admin-brand/10 rounded px-1.5 py-0.5">
                              ↵
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}

                {/* Footer hint */}
                <div className="border-t border-admin-border px-3 py-2 flex items-center gap-3 bg-admin-bg">
                  <span className="text-[10px] text-admin-text-disabled">
                    <kbd className="bg-admin-surface border border-admin-border rounded px-1 font-mono">↑↓</kbd> navigate
                  </span>
                  <span className="text-[10px] text-admin-text-disabled">
                    <kbd className="bg-admin-surface border border-admin-border rounded px-1 font-mono">↵</kbd> open
                  </span>
                  <span className="text-[10px] text-admin-text-disabled">
                    <kbd className="bg-admin-surface border border-admin-border rounded px-1 font-mono">Esc</kbd> close
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
        <div className="relative">
          <button
            ref={bellRef}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="p-2 rounded-full text-admin-text-secondary hover:text-admin-text-primary hover:bg-admin-bg relative transition-colors cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4.5 min-w-4.5 px-1 bg-admin-danger text-white rounded-full text-[9px] font-bold flex items-center justify-center border border-white">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          <NotificationDropdown
            isOpen={isDropdownOpen}
            onClose={() => setIsDropdownOpen(false)}
            notifications={notifications}
            unreadCount={unreadCount}
            onMarkRead={handleMarkRead}
            onMarkAllRead={handleMarkAllRead}
            bellRef={bellRef}
          />
        </div>

        <div className="h-6 w-px bg-admin-border" />

        <button
          onClick={() => navigate('/profile')}
          className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-admin-bg transition-colors"
          aria-label="Admin profile options"
        >
          <div className="rounded-full bg-admin-brand-light p-1.5 text-admin-brand">
            <User className="h-4 w-4" />
          </div>
          <span className="hidden md:inline text-sm font-semibold text-admin-text-primary">
            Administrator
          </span>
        </button>
      </div>
    </header>
  );
}
