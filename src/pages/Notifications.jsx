import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BellOff, 
  ShoppingCart, 
  Star, 
  Users, 
  AlertCircle, 
  CheckCheck, 
  Trash2, 
  RefreshCw,
  Bell
} from 'lucide-react';
import { notificationService } from '../services/notificationService';
import useToast from '../hooks/useToast';
import { cn } from '../utils/classNames';
import { playNotificationSound } from '../utils/sound';

export default function Notifications() {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchNotifications = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await notificationService.getAll();
      setNotifications(data);
      const count = await notificationService.getUnreadCount();
      setUnreadCount(count);
    } catch {
      addToast('Failed to load notifications', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [addToast]);

  const handleSimulateNotification = async () => {
    try {
      const mockAlerts = [
        {
          id: `NTF-${Date.now()}-1`,
          title: 'New Order Received',
          message: `Order #ORD-${Math.floor(5000 + Math.random() * 1000)} was successfully placed for crystal tumbled stones.`,
          type: 'order',
          relatedId: 'ORD-5003',
          path: '/orders',
          isRead: false,
          createdAt: new Date().toISOString()
        },
        {
          id: `NTF-${Date.now()}-2`,
          title: 'New Review Submitted',
          message: 'An anonymous buyer left a 4-star review on Rose Quartz Spheres.',
          type: 'review',
          relatedId: 'REV-2005',
          path: '/reviews',
          isRead: false,
          createdAt: new Date().toISOString()
        },
        {
          id: `NTF-${Date.now()}-3`,
          title: 'Low Stock Alert',
          message: 'Citrine Tumbled Crystals are below the 5 unit threshold.',
          type: 'system',
          relatedId: 'PROD-9004',
          path: '/products',
          isRead: false,
          createdAt: new Date().toISOString()
        }
      ];

      const selected = mockAlerts[Math.floor(Math.random() * mockAlerts.length)];
      const current = await notificationService.getAll();
      const updated = [selected, ...current];
      localStorage.setItem('divyagems_notifications', JSON.stringify(updated));
      
      playNotificationSound();
      addToast('New alert simulated successfully', 'success');
      fetchNotifications();
    } catch {
      addToast('Failed to simulate notification', 'error');
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const handleMarkRead = async (id) => {
    try {
      await notificationService.markAsRead(id);
      fetchNotifications();
    } catch {
      addToast('Failed to update notification', 'error');
    }
  };

  const handleMarkAllRead = async () => {
    if (unreadCount === 0) return;
    try {
      await notificationService.markAllAsRead();
      addToast('All notifications marked as read', 'success');
      fetchNotifications();
    } catch {
      addToast('Failed to mark notifications read', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await notificationService.delete(id);
      addToast('Notification deleted', 'success');
      fetchNotifications();
    } catch {
      addToast('Failed to delete notification', 'error');
    }
  };

  const handleClearAll = async () => {
    if (notifications.length === 0) return;
    try {
      // Clear all by resetting to empty array in localStorage
      localStorage.setItem('divyagems_notifications', JSON.stringify([]));
      addToast('All notifications cleared', 'success');
      fetchNotifications();
    } catch {
      addToast('Failed to clear notifications', 'error');
    }
  };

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

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  return (
    <div className="space-y-6 max-w-none p-1.5 sm:p-6 pb-12">
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-admin-text-primary tracking-tight">Notifications</h1>
          <p className="text-sm text-admin-text-secondary mt-1">
            Stay updated with recent orders, review moderation alerts, and customer registries.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSimulateNotification}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-admin-brand hover:bg-admin-brand/90 text-white text-sm font-bold rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            <Bell className="h-4 w-4" />
            <span>Simulate Alert</span>
          </button>

          {notifications.length > 0 && (
            <>
              <button
                onClick={handleMarkAllRead}
                disabled={unreadCount === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-admin-border hover:bg-admin-bg text-admin-text-secondary disabled:opacity-45 hover:text-admin-text-primary text-sm font-semibold rounded-lg shadow-sm transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <CheckCheck className="h-4 w-4" />
                <span>Mark all as read</span>
              </button>

              <button
                onClick={handleClearAll}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-admin-danger/35 hover:bg-admin-danger-bg text-admin-danger text-sm font-semibold rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
                <span>Clear All</span>
              </button>
            </>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <RefreshCw className="h-8 w-8 text-admin-brand animate-spin" />
        </div>
      ) : notifications.length > 0 ? (
        <div className="bg-white border border-admin-border rounded-2xl shadow-sm divide-y divide-admin-border">
          {notifications.map((item) => {
            const config = getIcon(item.type);
            const Icon = config.icon;
            
            return (
              <div
                key={item.id}
                className={cn(
                  "p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between transition-colors hover:bg-admin-bg/15 relative",
                  !item.isRead && "bg-admin-brand-light/10"
                )}
              >
                {!item.isRead && (
                  <span className="absolute top-0 bottom-0 left-0 w-1.5 bg-admin-brand" />
                )}

                <div 
                  className="flex gap-4 items-start cursor-pointer flex-1"
                  onClick={() => {
                    handleMarkRead(item.id);
                    navigate(item.path);
                  }}
                >
                  <div className={cn(
                    "h-10 w-10 rounded-xl border flex items-center justify-center flex-shrink-0 mt-0.5",
                    config.color
                  )}>
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-admin-text-primary">
                      {item.title}
                    </h3>
                    <p className="text-sm text-admin-text-secondary">
                      {item.message}
                    </p>
                    <div className="text-xxs font-mono text-admin-text-disabled">
                      {formatTime(item.createdAt)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 pl-14 sm:pl-0">
                  {!item.isRead && (
                    <button
                      type="button"
                      onClick={() => handleMarkRead(item.id)}
                      className="text-xs font-bold text-admin-brand hover:underline cursor-pointer focus:outline-none"
                    >
                      Mark as read
                    </button>
                  )}
                  
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="p-1.5 text-admin-text-disabled hover:text-admin-danger hover:bg-admin-danger-bg rounded-lg transition-colors cursor-pointer"
                    title="Delete Notification"
                  >
                    <Trash2 className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* EMPTY STATE */
        <div className="text-center py-20 bg-white rounded-2xl border border-admin-border shadow-sm flex flex-col items-center">
          <div className="rounded-full p-4 mb-4 ring-8 ring-gray-50 bg-gray-100 text-gray-500">
            <BellOff className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-bold text-admin-text-primary">
            No notifications yet
          </h3>
          <p className="text-sm text-admin-text-secondary max-w-sm mt-1">
            You are fully up to date! Recent order listings and moderation alerts will be logged here.
          </p>
        </div>
      )}
    </div>
  );
}
