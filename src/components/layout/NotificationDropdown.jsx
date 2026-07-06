import React, { useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  BellOff, 
  ShoppingCart, 
  Star, 
  Users, 
  AlertCircle, 
  CheckCheck,
  CheckCircle
} from 'lucide-react';
import { cn } from '../../utils/classNames';

export default function NotificationDropdown({
  isOpen,
  onClose,
  notifications = [],
  unreadCount,
  onMarkRead,
  onMarkAllRead,
  bellRef
}) {
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Close on click outside or Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      // Don't close if clicking on the bell icon button itself
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(e.target) && 
        bellRef.current && 
        !bellRef.current.contains(e.target)
      ) {
        onClose();
      }
    };

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose, bellRef]);

  if (!isOpen) return null;

  // Custom icon map per notification type
  const getIcon = (type) => {
    switch (type) {
      case 'order':
        return {
          icon: ShoppingCart,
          color: 'text-blue-600 bg-blue-50 border-blue-100'
        };
      case 'review':
        return {
          icon: Star,
          color: 'text-amber-600 bg-amber-50 border-amber-100'
        };
      case 'user':
        return {
          icon: Users,
          color: 'text-green-600 bg-green-50 border-green-100'
        };
      default:
        return {
          icon: AlertCircle,
          color: 'text-purple-600 bg-purple-50 border-purple-100'
        };
    }
  };

  const handleItemClick = (notification) => {
    onMarkRead(notification.id);
    onClose();
    navigate(notification.path);
  };

  // Format relative timestamp
  const formatTime = (dateString) => {
    const diff = new Date().getTime() - new Date(dateString).getTime();
    const mins = Math.floor(diff / (1000 * 60));
    const hrs = Math.floor(mins / 60);
    const days = Math.floor(hrs / 24);

    if (mins < 60) return mins <= 1 ? 'Just now' : `${mins}m ago`;
    if (hrs < 24) return `${hrs}h ago`;
    return `${days}d ago`;
  };

  return (
    <div 
      ref={dropdownRef}
      className="absolute right-0 mt-2.5 w-[360px] bg-white border border-admin-border rounded-2xl shadow-xl z-50 overflow-hidden transform origin-top-right transition-all animate-in fade-in slide-in-from-top-2 duration-150"
    >
      {/* Header Row */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-admin-border bg-gray-50/50">
        <div className="flex items-center gap-2">
          <span className="font-bold text-admin-text-primary text-sm">Notifications</span>
          {unreadCount > 0 && (
            <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full text-xxs font-bold bg-admin-brand text-white">
              {unreadCount} new
            </span>
          )}
        </div>
        
        {unreadCount > 0 ? (
          <button
            type="button"
            onClick={onMarkAllRead}
            className="text-xs font-bold text-admin-brand hover:underline flex items-center gap-1 focus:outline-none cursor-pointer"
          >
            <CheckCheck className="h-3.5 w-3.5" />
            <span>Mark all as read</span>
          </button>
        ) : (
          <span className="text-xs font-semibold text-admin-text-disabled flex items-center gap-1">
            <CheckCircle className="h-3.5 w-3.5" />
            <span>All read</span>
          </span>
        )}
      </div>

      {/* Notifications List (Scrollable Area) */}
      <div className="max-h-[360px] overflow-y-auto divide-y divide-admin-border/50 no-scrollbar">
        {notifications.length > 0 ? (
          notifications.map((item) => {
            const config = getIcon(item.type);
            const IconComponent = config.icon;
            
            return (
              <div
                key={item.id}
                onClick={() => handleItemClick(item)}
                className={cn(
                  "p-4 flex gap-3 transition-colors cursor-pointer select-none relative items-start hover:bg-admin-bg/35",
                  !item.isRead && "bg-admin-brand-light/20"
                )}
              >
                {/* Unread dot indicator */}
                {!item.isRead && (
                  <span className="absolute top-4.5 right-4 h-2 w-2 rounded-full bg-admin-brand" />
                )}

                {/* Left Type Icon */}
                <div className={cn(
                  "h-8.5 w-8.5 rounded-xl border flex items-center justify-center flex-shrink-0",
                  config.color
                )}>
                  <IconComponent className="h-4.5 w-4.5" />
                </div>

                {/* Middle details */}
                <div className="space-y-1 pr-4">
                  <div className="text-xs font-bold text-admin-text-primary leading-tight">
                    {item.title}
                  </div>
                  <p className="text-xxs text-admin-text-secondary leading-relaxed line-clamp-2">
                    {item.message}
                  </p>
                  <div className="text-[10px] font-mono text-admin-text-disabled">
                    {formatTime(item.createdAt)}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          /* EMPTY STATE */
          <div className="py-12 px-6 flex flex-col items-center justify-center text-center">
            <div className="h-12 w-12 rounded-full bg-gray-50 border border-admin-border flex items-center justify-center mb-3 text-admin-text-disabled">
              <BellOff className="h-6 w-6" />
            </div>
            <h4 className="text-xs font-bold text-admin-text-primary">
              No notifications yet
            </h4>
            <p className="text-xxs text-admin-text-secondary mt-1 max-w-[220px] leading-relaxed">
              We'll notify you when new orders are placed or reviews require your moderation.
            </p>
          </div>
        )}
      </div>

      {/* Footer link */}
      <div className="border-t border-admin-border bg-gray-50/50">
        <Link
          to="/notifications"
          onClick={onClose}
          className="block w-full py-3 text-center text-xs font-bold text-admin-brand hover:bg-admin-brand-light/35 transition-colors"
        >
          View All Notifications
        </Link>
      </div>

    </div>
  );
}
