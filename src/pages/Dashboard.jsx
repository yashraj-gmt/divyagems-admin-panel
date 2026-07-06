import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Tag, 
  Users, 
  ShoppingCart, 
  Layers,
  Banknote,
  TrendingUp,
  CalendarDays,
  Calendar,
  Wallet
} from 'lucide-react';
import { Link } from 'react-router-dom';

import StatCard from '../components/common/StatCard';
import Table from '../components/common/Table';
import Badge from '../components/common/Badge';
import MonthlySalesChart from '../components/charts/MonthlySalesChart';
import OrdersByStatusChart from '../components/charts/OrdersByStatusChart';
import OrderStatusBadge from '../components/orders/OrderStatusBadge';
import { formatCurrency } from '../utils/formatCurrency';
import { OrderStatusEnum } from '../constants/orderStatus';
import { cn } from '../utils/classNames';

// MOCK DATA for Dashboard
const mockOverviewStats = {
  totalProducts: 145,
  activeProducts: 132,
  totalCategories: 12,
  totalUsers: 843,
  newUsersThisMonth: 42, // Used as trend for Total Users
  totalOrders: 1245
};

const mockRevenueStats = {
  today: 12450,
  thisWeek: 85600,
  thisMonth: 345000,
  total: 4560800
};

const mockMonthlySales = [
  { month: 'Jan', revenue: 150000, orders: 45 },
  { month: 'Feb', revenue: 180000, orders: 52 },
  { month: 'Mar', revenue: 210000, orders: 61 },
  { month: 'Apr', revenue: 190000, orders: 55 },
  { month: 'May', revenue: 250000, orders: 75 },
  { month: 'Jun', revenue: 280000, orders: 82 },
  { month: 'Jul', revenue: 310000, orders: 94 },
  { month: 'Aug', revenue: 290000, orders: 86 },
  { month: 'Sep', revenue: 350000, orders: 105 },
  { month: 'Oct', revenue: 420000, orders: 125 },
  { month: 'Nov', revenue: 480000, orders: 142 },
  { month: 'Dec', revenue: 520000, orders: 160 },
];

const mockOrdersByStatus = [
  { status: OrderStatusEnum.PENDING, value: 15 },
  { status: OrderStatusEnum.PROCESSING, value: 25 },
  { status: OrderStatusEnum.SHIPPED, value: 40 },
  { status: OrderStatusEnum.DELIVERED, value: 120 },
  { status: OrderStatusEnum.CANCELLED, value: 5 },
];

const mockRecentOrders = [
  { id: 'ORD-8943', status: OrderStatusEnum.PENDING, paymentStatus: 'Unpaid', total: 4500, items: 2, date: '2023-11-20T14:30:00Z' },
  { id: 'ORD-8942', status: OrderStatusEnum.PROCESSING, paymentStatus: 'Paid', total: 12500, items: 4, date: '2023-11-20T11:15:00Z' },
  { id: 'ORD-8941', status: OrderStatusEnum.SHIPPED, paymentStatus: 'Paid', total: 3200, items: 1, date: '2023-11-19T16:45:00Z' },
  { id: 'ORD-8940', status: OrderStatusEnum.DELIVERED, paymentStatus: 'Paid', total: 8900, items: 3, date: '2023-11-18T09:20:00Z' },
  { id: 'ORD-8939', status: OrderStatusEnum.CANCELLED, paymentStatus: 'Refunded', total: 1500, items: 1, date: '2023-11-17T13:10:00Z' },
];

const mockTopProducts = [
  { id: 1, name: 'Amethyst Cluster', sold: 145, revenue: 125000 },
  { id: 2, name: 'Rose Quartz Sphere', sold: 98, revenue: 85000 },
  { id: 3, name: 'Clear Quartz Point', sold: 85, revenue: 45000 },
  { id: 4, name: 'Citrine Tumbled Stones', sold: 120, revenue: 36000 },
  { id: 5, name: 'Lapis Lazuli Pendant', sold: 65, revenue: 58500 },
];

const mockLowStock = [
  { id: 101, name: 'Black Tourmaline Log', sku: 'BT-LOG-01', stock: 0, threshold: 5 },
  { id: 102, name: 'Moldavite Tecktite', sku: 'MD-TK-05', stock: 2, threshold: 10 },
  { id: 103, name: 'Selenite Tower 6"', sku: 'SL-TW-06', stock: 4, threshold: 15 },
  { id: 104, name: 'Malachite Heart', sku: 'ML-HT-01', stock: 5, threshold: 5 },
];

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate data fetching
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // 1.5s simulated loading
    return () => clearTimeout(timer);
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    let relative = '';
    if (hours < 24) {
      relative = `${hours} hours ago`;
    } else if (days === 1) {
      relative = 'Yesterday';
    } else {
      relative = `${days} days ago`;
    }

    return (
      <span title={date.toLocaleString()} className="cursor-help border-b border-dotted border-admin-text-disabled">
        {relative}
      </span>
    );
  };

  const getPaymentBadgeColor = (status) => {
    switch (status) {
      case 'Paid': return 'bg-admin-success-bg text-admin-success';
      case 'Unpaid': return 'bg-admin-warning-bg text-admin-warning';
      case 'Refunded': return 'bg-admin-bg text-admin-text-secondary';
      default: return 'bg-admin-bg text-admin-text-secondary';
    }
  };

  return (
    <div className="space-y-6 max-w-none">
      <div>
        <h1 className="text-2xl font-bold text-admin-text-primary tracking-tight">Dashboard</h1>
        <p className="text-sm text-admin-text-secondary mt-1">Overview of your store's performance.</p>
      </div>

      {/* 1. OVERVIEW ROW */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard 
          title="Total Products" 
          value={mockOverviewStats.totalProducts} 
          icon={Package} 
          isLoading={isLoading} 
        />
        <StatCard 
          title="Active Products" 
          value={mockOverviewStats.activeProducts} 
          icon={Tag} 
          isLoading={isLoading} 
        />
        <StatCard 
          title="Total Categories" 
          value={mockOverviewStats.totalCategories} 
          icon={Layers} 
          isLoading={isLoading} 
        />
        <StatCard 
          title="Total Users" 
          value={mockOverviewStats.totalUsers} 
          icon={Users} 
          isLoading={isLoading} 
          trend={{ isPositive: true, value: mockOverviewStats.newUsersThisMonth }}
        />
        <StatCard 
          title="Total Orders" 
          value={mockOverviewStats.totalOrders} 
          icon={ShoppingCart} 
          isLoading={isLoading} 
        />
      </div>

      {/* 2. REVENUE ROW */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Today's Revenue" 
          value={formatCurrency(mockRevenueStats.today)} 
          icon={Banknote} 
          variant="revenue" 
          isLoading={isLoading} 
        />
        <StatCard 
          title="This Week's Revenue" 
          value={formatCurrency(mockRevenueStats.thisWeek)} 
          icon={CalendarDays} 
          variant="revenue" 
          isLoading={isLoading} 
        />
        <StatCard 
          title="This Month's Revenue" 
          value={formatCurrency(mockRevenueStats.thisMonth)} 
          icon={Calendar} 
          variant="revenue" 
          isLoading={isLoading} 
        />
        <StatCard 
          title="Total Revenue" 
          value={formatCurrency(mockRevenueStats.total)} 
          icon={Wallet} 
          variant="revenue" 
          isLoading={isLoading} 
        />
      </div>

      {/* 3. TWO-COLUMN CHART ROW */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-lg border border-admin-border bg-admin-surface p-6 shadow-sm lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-admin-text-primary">Revenue & Orders</h2>
            <div className="text-sm text-admin-text-secondary">Last 12 Months</div>
          </div>
          <MonthlySalesChart data={mockMonthlySales} isLoading={isLoading} />
        </div>
        <div className="rounded-lg border border-admin-border bg-admin-surface p-6 shadow-sm lg:col-span-1">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-admin-text-primary">Orders by Status</h2>
            <p className="text-sm text-admin-text-secondary">Distribution of all-time orders</p>
          </div>
          <OrdersByStatusChart data={mockOrdersByStatus} isLoading={isLoading} />
        </div>
      </div>

      {/* 4. RECENT ORDERS TABLE */}
      <div className="rounded-lg border border-admin-border bg-admin-surface shadow-sm overflow-hidden">
        <div className="border-b border-admin-border px-6 py-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-admin-text-primary">Recent Orders</h2>
          <Link to="/products" className="text-sm font-semibold text-admin-brand hover:text-admin-brand/90 transition-colors">
            View All Orders &rarr;
          </Link>
        </div>
        {isLoading ? (
          <div className="p-6 space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-10 bg-admin-bg animate-pulse rounded"></div>
            ))}
          </div>
        ) : mockRecentOrders.length > 0 ? (
          <Table 
            className="border-0 shadow-none rounded-none"
            columns={[
              { 
                header: 'Order ID', 
                accessorKey: 'id',
                cell: (row) => (
                  <Link to={`/orders/${row.id}`} className="font-mono font-semibold text-admin-brand hover:underline">
                    {row.id}
                  </Link>
                )
              },
              { 
                header: 'Status', 
                accessorKey: 'status',
                cell: (row) => <OrderStatusBadge status={row.status} />
              },
              { 
                header: 'Payment Status', 
                accessorKey: 'paymentStatus',
                cell: (row) => (
                  <Badge className={getPaymentBadgeColor(row.paymentStatus)}>
                    {row.paymentStatus}
                  </Badge>
                )
              },
              { 
                header: 'Total Amount', 
                accessorKey: 'total',
                cell: (row) => <span className="font-semibold text-admin-text-primary">{formatCurrency(row.total)}</span>
              },
              { 
                header: 'Items', 
                accessorKey: 'items',
                cell: (row) => <span className="text-admin-text-secondary">{row.items}</span>
              },
              { 
                header: 'Placed On', 
                accessorKey: 'date',
                cell: (row) => formatDate(row.date)
              },
            ]}
            data={mockRecentOrders}
          />
        ) : (
          <div className="p-8 text-center text-sm text-admin-text-secondary">
            No recent orders.
          </div>
        )}
      </div>

      {/* 5. TWO-COLUMN BOTTOM ROW */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left: TOP SELLING PRODUCTS */}
        <div className="rounded-lg border border-admin-border bg-admin-surface shadow-sm overflow-hidden flex flex-col">
          <div className="border-b border-admin-border px-6 py-5">
            <h2 className="text-lg font-semibold text-admin-text-primary">Top Selling Products</h2>
          </div>
          <div className="flex-grow">
            {isLoading ? (
              <div className="p-6 space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-10 bg-admin-bg animate-pulse rounded"></div>
                ))}
              </div>
            ) : mockTopProducts.length > 0 ? (
               <Table 
                className="border-0 shadow-none rounded-none"
                columns={[
                  { header: 'Product Name', accessorKey: 'name', cell: (row) => <span className="font-semibold text-admin-text-primary">{row.name}</span> },
                  { header: 'Total Sold', accessorKey: 'sold', cell: (row) => <span className="text-admin-text-secondary">{row.sold} units</span> },
                  { header: 'Revenue', accessorKey: 'revenue', cell: (row) => <span className="font-semibold text-admin-success">{formatCurrency(row.revenue)}</span> },
                ]}
                data={mockTopProducts}
              />
            ) : (
              <div className="p-8 text-center text-sm text-admin-text-secondary flex items-center justify-center min-h-[200px]">
                No product data yet.
              </div>
            )}
          </div>
        </div>

        {/* Right: LOW STOCK ALERTS */}
        <div className="rounded-lg border border-admin-border bg-admin-surface shadow-sm overflow-hidden flex flex-col">
          <div className="border-b border-admin-border px-6 py-5">
            <h2 className="text-lg font-semibold text-admin-text-primary">Low Stock Alerts</h2>
          </div>
          <div className="flex-grow">
            {isLoading ? (
              <div className="p-6 space-y-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-10 bg-admin-bg animate-pulse rounded"></div>
                ))}
              </div>
            ) : mockLowStock.length > 0 ? (
              <Table 
                className="border-0 shadow-none rounded-none"
                columns={[
                  { 
                    header: 'Product', 
                    accessorKey: 'name',
                    cell: (row) => (
                      <div>
                        <div className="font-semibold text-admin-text-primary">{row.name}</div>
                        <div className="text-xs font-mono text-admin-text-secondary mt-0.5">{row.sku}</div>
                      </div>
                    )
                  },
                  { 
                    header: 'Stock', 
                    accessorKey: 'stock',
                    cell: (row) => {
                      const isZero = row.stock === 0;
                      return (
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            "font-bold",
                            isZero ? "text-admin-danger" : "text-admin-warning"
                          )}>
                            {row.stock}
                          </span>
                          <span className="text-xs text-admin-text-disabled">/ {row.threshold}</span>
                        </div>
                      );
                    }
                  },
                  {
                    header: 'Action',
                    accessorKey: 'id',
                    cell: (row) => (
                      <Link 
                        to={`/products/${row.id}/edit`}
                        className="inline-flex items-center justify-center rounded-lg text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-brand border border-admin-border bg-admin-surface hover:bg-admin-bg hover:text-admin-text-primary h-8 px-3"
                      >
                        Restock
                      </Link>
                    )
                  }
                ]}
                data={mockLowStock}
              />
            ) : (
              <div className="p-8 text-center text-sm text-admin-text-secondary flex items-center justify-center min-h-[200px]">
                Inventory levels are healthy.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
