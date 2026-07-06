import { OrderStatusEnum } from '../constants/orderStatus';

const STORAGE_KEY = 'divyagems_orders';

const INITIAL_ORDERS = [
  {
    id: 'ORD-8943',
    email: 'alex.smith@example.com',
    primaryImageUrl: 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=80&auto=format&fit=crop&q=60',
    status: OrderStatusEnum.PENDING,
    paymentStatus: 'PENDING',
    paymentMethod: 'ONLINE',
    totalAmount: 4900,
    itemCount: 2,
    placedOn: '2026-07-03T10:15:00Z',
    razorpayOrderId: 'rzp_order_QW1289zXyT',
    shippingProvider: '',
    trackingNumber: '',
    estimatedDelivery: '',
    notes: 'Please pack carefully. This is a gift for my sister.',
    shippingAddress: {
      name: 'Alex Smith',
      phone: '+91 98765 43210',
      addressLine1: 'Flat 405, Sapphire Towers',
      addressLine2: 'Jubilee Hills Road No. 36',
      city: 'Hyderabad',
      state: 'Telangana',
      postalCode: '500033',
      country: 'India'
    },
    billingAddress: null, // Same as shipping
    items: [
      {
        id: 'item-1',
        name: 'Amethyst Uruguay Cluster',
        variantName: 'Deep Purple (Large)',
        sku: 'AM-CL-DP-01',
        quantity: 1,
        unitPrice: 2500,
        productImageUrl: 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=80&auto=format&fit=crop&q=60'
      },
      {
        id: 'item-2',
        name: 'Clear Quartz Point',
        variantName: 'Raw Point',
        sku: 'CQ-PT-03',
        quantity: 1,
        unitPrice: 2000,
        productImageUrl: 'https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?w=80&auto=format&fit=crop&q=60'
      }
    ],
    statusHistory: [
      {
        status: OrderStatusEnum.PENDING,
        timestamp: '2026-07-03T10:15:00Z',
        comment: 'Order submitted by customer. Payment is pending via Razorpay.'
      }
    ],
    subtotal: 4500,
    shippingCharge: 150,
    discountAmount: 0,
    couponCode: '',
    taxAmount: 250
  },
  {
    id: 'ORD-8942',
    email: 'sarah.jones@example.com',
    primaryImageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=80&auto=format&fit=crop&q=60',
    status: OrderStatusEnum.PROCESSING,
    paymentStatus: 'PAID',
    paymentMethod: 'ONLINE',
    totalAmount: 13500,
    itemCount: 2,
    placedOn: '2026-07-02T16:30:00Z',
    razorpayOrderId: '',
    shippingProvider: '',
    trackingNumber: '',
    estimatedDelivery: '2026-07-07',
    notes: '',
    shippingAddress: {
      name: 'Sarah Jones',
      phone: '+91 99999 88888',
      addressLine1: 'Building 12, Cyber Meadows',
      addressLine2: 'Kondapur',
      city: 'Hyderabad',
      state: 'Telangana',
      postalCode: '500084',
      country: 'India'
    },
    billingAddress: {
      name: 'Sarah Jones Inc.',
      phone: '+91 99999 88888',
      addressLine1: 'Suite 400, WeWork Building',
      addressLine2: 'Hitec City',
      city: 'Hyderabad',
      state: 'Telangana',
      postalCode: '500081',
      country: 'India'
    },
    items: [
      {
        id: 'item-3',
        name: 'Rose Quartz Sphere',
        variantName: 'Polished Sphere (80mm)',
        sku: 'RQ-SP-02',
        quantity: 1,
        unitPrice: 5000,
        productImageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=80&auto=format&fit=crop&q=60'
      },
      {
        id: 'item-4',
        name: 'Citrine Tumbled Crystals',
        variantName: 'Premium 250g bag',
        sku: 'CT-TS-04',
        quantity: 2,
        unitPrice: 4000,
        productImageUrl: 'https://images.unsplash.com/photo-1615111784767-4d7c415f3ec7?w=80&auto=format&fit=crop&q=60'
      }
    ],
    statusHistory: [
      {
        status: OrderStatusEnum.PENDING,
        timestamp: '2026-07-02T16:30:00Z',
        comment: 'Order placed by customer.'
      },
      {
        status: OrderStatusEnum.PROCESSING,
        timestamp: '2026-07-02T16:45:00Z',
        comment: 'Payment verified. Order moved to processing and packaging.'
      }
    ],
    subtotal: 13000,
    shippingCharge: 0,
    discountAmount: 500,
    couponCode: 'WELCOME500',
    taxAmount: 1000
  },
  {
    id: 'ORD-8941',
    email: 'michael.brown@example.com',
    primaryImageUrl: 'https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?w=80&auto=format&fit=crop&q=60',
    status: OrderStatusEnum.SHIPPED,
    paymentStatus: 'PAID',
    paymentMethod: 'ONLINE',
    totalAmount: 3450,
    itemCount: 1,
    placedOn: '2026-07-02T09:45:00Z',
    razorpayOrderId: '',
    shippingProvider: 'Delhivery',
    trackingNumber: 'DLV129847389',
    estimatedDelivery: '2026-07-06',
    notes: 'Leave at front desk if unavailable.',
    shippingAddress: {
      name: 'Michael Brown',
      phone: '+91 97777 66666',
      addressLine1: 'House 56, Sector 15',
      addressLine2: 'Noida',
      city: 'Noida',
      state: 'Uttar Pradesh',
      postalCode: '201301',
      country: 'India'
    },
    billingAddress: null,
    items: [
      {
        id: 'item-5',
        name: 'Clear Quartz Point',
        variantName: 'Raw Point',
        sku: 'CQ-PT-03',
        quantity: 1,
        unitPrice: 3200,
        productImageUrl: 'https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?w=80&auto=format&fit=crop&q=60'
      }
    ],
    statusHistory: [
      {
        status: OrderStatusEnum.PENDING,
        timestamp: '2026-07-02T09:45:00Z',
        comment: 'Order placed by customer.'
      },
      {
        status: OrderStatusEnum.PROCESSING,
        timestamp: '2026-07-02T10:15:00Z',
        comment: 'Payment success. Awaiting packaging.'
      },
      {
        status: OrderStatusEnum.SHIPPED,
        timestamp: '2026-07-02T14:50:00Z',
        comment: 'Shipped via Delhivery. Tracking Number: DLV129847389.'
      }
    ],
    subtotal: 3200,
    shippingCharge: 100,
    discountAmount: 0,
    couponCode: '',
    taxAmount: 150
  },
  {
    id: 'ORD-8940',
    email: 'emily.davis@example.com',
    primaryImageUrl: 'https://images.unsplash.com/photo-1615111784767-4d7c415f3ec7?w=80&auto=format&fit=crop&q=60',
    status: OrderStatusEnum.DELIVERED,
    paymentStatus: 'PAID',
    paymentMethod: 'COD',
    totalAmount: 9350,
    itemCount: 1,
    placedOn: '2026-07-01T14:20:00Z',
    razorpayOrderId: '',
    shippingProvider: 'BlueDart',
    trackingNumber: 'BD8947382',
    estimatedDelivery: '2026-07-04',
    notes: '',
    shippingAddress: {
      name: 'Emily Davis',
      phone: '+91 96666 55555',
      addressLine1: 'Villa 14, Royal Palm Estates',
      addressLine2: 'Whitefield',
      city: 'Bengaluru',
      state: 'Karnataka',
      postalCode: '560066',
      country: 'India'
    },
    billingAddress: null,
    items: [
      {
        id: 'item-6',
        name: 'Citrine Tumbled Crystals',
        variantName: 'Premium 250g bag',
        sku: 'CT-TS-04',
        quantity: 1,
        unitPrice: 8900,
        productImageUrl: 'https://images.unsplash.com/photo-1615111784767-4d7c415f3ec7?w=80&auto=format&fit=crop&q=60'
      }
    ],
    statusHistory: [
      {
        status: OrderStatusEnum.PENDING,
        timestamp: '2026-07-01T14:20:00Z',
        comment: 'Order placed using Cash on Delivery.'
      },
      {
        status: OrderStatusEnum.PROCESSING,
        timestamp: '2026-07-01T15:30:00Z',
        comment: 'COD Order verified by Phone Call.'
      },
      {
        status: OrderStatusEnum.SHIPPED,
        timestamp: '2026-07-02T11:00:00Z',
        comment: 'Dispatched via BlueDart.'
      },
      {
        status: OrderStatusEnum.DELIVERED,
        timestamp: '2026-07-03T10:00:00Z',
        comment: 'Delivered to customer. Cash Collected: Rs 9,350.'
      }
    ],
    subtotal: 8900,
    shippingCharge: 150,
    discountAmount: 150,
    couponCode: 'FREESHIP',
    taxAmount: 450
  },
  {
    id: 'ORD-8939',
    email: 'david.wilson@example.com',
    primaryImageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=80&auto=format&fit=crop&q=60',
    status: OrderStatusEnum.CANCELLED,
    paymentStatus: 'REFUNDED',
    paymentMethod: 'ONLINE',
    totalAmount: 1650,
    itemCount: 1,
    placedOn: '2026-06-30T11:10:00Z',
    razorpayOrderId: '',
    shippingProvider: '',
    trackingNumber: '',
    estimatedDelivery: '',
    notes: '',
    shippingAddress: {
      name: 'David Wilson',
      phone: '+91 95555 44444',
      addressLine1: '32-A, Residency Greens',
      addressLine2: 'Gurugram',
      city: 'Gurugram',
      state: 'Haryana',
      postalCode: '122003',
      country: 'India'
    },
    billingAddress: null,
    items: [
      {
        id: 'item-7',
        name: 'Rose Quartz Sphere',
        variantName: 'Small Sphere (40mm)',
        sku: 'RQ-SP-02-SM',
        quantity: 1,
        unitPrice: 1500,
        productImageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=80&auto=format&fit=crop&q=60'
      }
    ],
    statusHistory: [
      {
        status: OrderStatusEnum.PENDING,
        timestamp: '2026-06-30T11:10:00Z',
        comment: 'Order placed by customer.'
      },
      {
        status: OrderStatusEnum.CANCELLED,
        timestamp: '2026-06-30T14:30:00Z',
        comment: 'Cancelled by admin: Customer requested cancellation before dispatch. Refund of Rs 1,650 initiated.'
      }
    ],
    subtotal: 1500,
    shippingCharge: 100,
    discountAmount: 0,
    couponCode: '',
    taxAmount: 50
  }
];

// Helper to populate empty fields dynamically for minor details
const populateMissingDetails = (ordersList) => {
  return ordersList.map(o => {
    if (!o.items) {
      o.items = [
        {
          id: 'item-fallback',
          name: 'Amethyst Crystal Cluster',
          variantName: 'Deep Purple Medium',
          sku: 'AM-CL-01',
          quantity: o.itemCount || 1,
          unitPrice: Math.floor(o.totalAmount / (o.itemCount || 1)),
          productImageUrl: o.primaryImageUrl || 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=80&auto=format&fit=crop&q=60'
        }
      ];
    }
    if (!o.shippingAddress) {
      o.shippingAddress = {
        name: o.email.split('@')[0].replace('.', ' '),
        phone: '+91 99999 11111',
        addressLine1: 'Plot 105, Sector 4',
        addressLine2: 'Salt Lake',
        city: 'Kolkata',
        state: 'West Bengal',
        postalCode: '700091',
        country: 'India'
      };
    }
    if (!o.statusHistory) {
      o.statusHistory = [
        {
          status: OrderStatusEnum.PENDING,
          timestamp: o.placedOn,
          comment: 'Order created.'
        }
      ];
      if (o.status !== OrderStatusEnum.PENDING) {
        o.statusHistory.push({
          status: o.status,
          timestamp: new Date(new Date(o.placedOn).getTime() + 3600000).toISOString(),
          comment: `Order status transitioned to ${o.status}`
        });
      }
    }
    if (o.subtotal === undefined) {
      o.subtotal = o.totalAmount;
      o.shippingCharge = 0;
      o.discountAmount = 0;
      o.taxAmount = 0;
    }
    return o;
  });
};

export const orderService = {
  getAll: async (params = {}) => {
    await new Promise(r => setTimeout(r, 300));
    
    let rawData = localStorage.getItem(STORAGE_KEY);
    let ordersList;
    if (!rawData) {
      const populated = populateMissingDetails(INITIAL_ORDERS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(populated));
      ordersList = populated;
    } else {
      ordersList = JSON.parse(rawData);
    }
    
    let filtered = [...ordersList];
    
    // Filter Search
    if (params.search) {
      const q = params.search.trim().toLowerCase();
      filtered = filtered.filter(
        o => o.id.toLowerCase().includes(q) || o.email.toLowerCase().includes(q)
      );
    }
    
    // Filter Status
    if (params.status) {
      filtered = filtered.filter(o => o.status === params.status);
    }
    
    // Filter Payment Status
    if (params.paymentStatus) {
      filtered = filtered.filter(o => o.paymentStatus === params.paymentStatus);
    }
    
    // Filter Payment Method
    if (params.paymentMethod) {
      filtered = filtered.filter(o => o.paymentMethod === params.paymentMethod);
    }
    
    // Filter Dates
    if (params.fromDate) {
      const from = new Date(params.fromDate);
      filtered = filtered.filter(o => new Date(o.placedOn) >= from);
    }
    if (params.toDate) {
      const to = new Date(params.toDate);
      to.setHours(23, 59, 59, 999);
      filtered = filtered.filter(o => new Date(o.placedOn) <= to);
    }
    
    // Sort
    if (params.sortBy) {
      const field = params.sortBy;
      const isAsc = params.sortDir === 'asc';
      
      filtered.sort((a, b) => {
        let valA = a[field];
        let valB = b[field];
        
        if (field === 'placedOn') {
          valA = new Date(valA).getTime();
          valB = new Date(valB).getTime();
        }
        
        if (valA < valB) return isAsc ? -1 : 1;
        if (valA > valB) return isAsc ? 1 : -1;
        return 0;
      });
    } else {
      filtered.sort((a, b) => new Date(b.placedOn).getTime() - new Date(a.placedOn).getTime());
    }
    
    const page = Number(params.page) || 1;
    const limit = Number(params.limit) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    const items = filtered.slice(startIndex, endIndex);
    const totalItems = filtered.length;
    const totalPages = Math.ceil(totalItems / limit);
    
    return {
      items,
      totalItems,
      page,
      totalPages,
      limit
    };
  },
  
  getById: async (id) => {
    await new Promise(r => setTimeout(r, 450));
    
    let rawData = localStorage.getItem(STORAGE_KEY);
    let ordersList;
    if (!rawData) {
      const populated = populateMissingDetails(INITIAL_ORDERS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(populated));
      ordersList = populated;
    } else {
      ordersList = JSON.parse(rawData);
    }
    
    const order = ordersList.find(o => o.id === id);
    if (!order) throw new Error(`Order ${id} not found.`);
    return order;
  },
  
  updateStatus: async (id, { status, comment, trackingNumber, shippingProvider }) => {
    await new Promise(r => setTimeout(r, 500));
    
    let rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) throw new Error('No orders found');
    
    const ordersList = JSON.parse(rawData);
    const index = ordersList.findIndex(o => o.id === id);
    if (index === -1) throw new Error('Order not found');
    
    const order = ordersList[index];
    order.status = status;
    
    // Auto pay if delivered
    if (status === OrderStatusEnum.DELIVERED) {
      order.paymentStatus = 'PAID';
    }
    
    // Update tracking info if provided (or shipped)
    if (trackingNumber) order.trackingNumber = trackingNumber;
    if (shippingProvider) order.shippingProvider = shippingProvider;
    
    // Append to status history
    order.statusHistory.push({
      status,
      timestamp: new Date().toISOString(),
      comment: comment || `Order status updated to ${status}.`
    });
    
    ordersList[index] = order;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ordersList));
    return order;
  },
  
  cancel: async (id, { reason }) => {
    await new Promise(r => setTimeout(r, 500));
    
    let rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) throw new Error('No orders found');
    
    const ordersList = JSON.parse(rawData);
    const index = ordersList.findIndex(o => o.id === id);
    if (index === -1) throw new Error('Order not found');
    
    const order = ordersList[index];
    order.status = OrderStatusEnum.CANCELLED;
    
    // Initiate refund if already paid
    if (order.paymentStatus === 'PAID') {
      order.paymentStatus = 'REFUNDED';
    }
    
    // Append cancel reason
    order.statusHistory.push({
      status: OrderStatusEnum.CANCELLED,
      timestamp: new Date().toISOString(),
      comment: reason || 'Cancelled by admin.'
    });
    
    ordersList[index] = order;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ordersList));
    return order;
  },
  
  exportCsv: async (params = {}) => {
    await new Promise(r => setTimeout(r, 1200));
    const result = await orderService.getAll({ ...params, page: 1, limit: 1000 });
    const orders = result.items;
    
    const headers = ['Order ID', 'Email', 'Status', 'Payment Status', 'Payment Method', 'Total Amount', 'Item Count', 'Placed On'];
    const rows = orders.map(o => [
      o.id,
      o.email,
      o.status,
      o.paymentStatus,
      o.paymentMethod,
      o.totalAmount,
      o.itemCount,
      o.placedOn
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(val => `"${String(val).replace(/"/g, '""')}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `orders_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    return true;
  }
};
