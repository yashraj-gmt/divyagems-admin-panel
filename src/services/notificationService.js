const STORAGE_KEY = 'divyagems_notifications';

const INITIAL_NOTIFICATIONS = [
  {
    id: 'NTF-101',
    title: 'New Order Placed',
    message: 'Customer Priya Patel placed order #ORD-5001 for Amethyst Clusters.',
    type: 'order',
    relatedId: 'ORD-5001',
    path: '/orders/ORD-5001',
    isRead: false,
    createdAt: '2026-07-03T16:15:00Z'
  },
  {
    id: 'NTF-102',
    title: 'Review Pending Moderation',
    message: 'Priya S. left a 5-star review on Amethyst Uruguay Cluster that requires approval.',
    type: 'review',
    relatedId: 'REV-2001',
    path: '/reviews',
    isRead: false,
    createdAt: '2026-07-03T15:30:00Z'
  },
  {
    id: 'NTF-103',
    title: 'Product Stock Alert',
    message: 'Raw point clear quartz stones are low in stock (only 3 units left).',
    type: 'system',
    relatedId: 'PROD-9002',
    path: '/products',
    isRead: false,
    createdAt: '2026-07-03T11:45:00Z'
  },
  {
    id: 'NTF-104',
    title: 'New User Registered',
    message: 'Amit Varma registered a customer profile account.',
    type: 'user',
    relatedId: 'USR-10010',
    path: '/users',
    isRead: true,
    createdAt: '2026-07-02T18:22:00Z'
  },
  {
    id: 'NTF-105',
    title: 'Low Stock Threshold Warning',
    message: 'Selenite Charging Plate has crossed the minimum threshold limits.',
    type: 'system',
    relatedId: 'PROD-9006',
    path: '/products',
    isRead: false,
    createdAt: '2026-07-02T10:10:00Z'
  },
  {
    id: 'NTF-106',
    title: 'Order Status Shipped',
    message: 'Order #ORD-5002 has been handed over to BlueDart tracking partners.',
    type: 'order',
    relatedId: 'ORD-5002',
    path: '/orders/ORD-5002',
    isRead: true,
    createdAt: '2026-07-01T14:40:00Z'
  },
  {
    id: 'NTF-107',
    title: 'User Profile Deactivated',
    message: 'Aditya Rao\'s login sessions were deactivated on revoking status rules.',
    type: 'user',
    relatedId: 'USR-1007',
    path: '/users',
    isRead: true,
    createdAt: '2026-06-30T09:05:00Z'
  }
];

export const notificationService = {
  getAll: async () => {
    // Simulate delay
    await new Promise(r => setTimeout(r, 150));
    
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_NOTIFICATIONS));
      return [...INITIAL_NOTIFICATIONS];
    }
    return JSON.parse(raw);
  },

  getUnreadCount: async () => {
    let list = await notificationService.getAll();
    return list.filter(n => !n.isRead).length;
  },

  markAsRead: async (id) => {
    let list = await notificationService.getAll();
    const index = list.findIndex(n => n.id === id);
    if (index !== -1) {
      list[index].isRead = true;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }
    return list;
  },

  markAllAsRead: async () => {
    let list = await notificationService.getAll();
    const updated = list.map(n => ({ ...n, isRead: true }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  },

  delete: async (id) => {
    let list = await notificationService.getAll();
    const filtered = list.filter(n => n.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return filtered;
  }
};
