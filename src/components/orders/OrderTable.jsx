import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Eye, 
  ShoppingBag, 
  ArrowUp, 
  ArrowDown, 
  ChevronsUpDown 
} from 'lucide-react';
import OrderStatusBadge from './OrderStatusBadge';
import Badge from '../common/Badge';
import { formatCurrency } from '../../utils/formatCurrency';
import { cn } from '../../utils/classNames';

export default function OrderTable({
  orders = [],
  sortBy,
  sortDir,
  onSort
}) {
  
  // Format placedOn to relative time + hover exact date
  const formatPlacedOn = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    let relative = '';
    if (minutes < 60) {
      relative = minutes <= 1 ? 'Just now' : `${minutes} mins ago`;
    } else if (hours < 24) {
      relative = `${hours} hours ago`;
    } else if (days === 1) {
      relative = 'Yesterday';
    } else {
      relative = `${days} days ago`;
    }

    return (
      <span 
        title={date.toLocaleString()} 
        className="cursor-help border-b border-dotted border-admin-text-disabled text-xs text-admin-text-secondary"
      >
        {relative}
      </span>
    );
  };

  // Get distinct color semantic mapping for Payment Status
  const getPaymentStatusBadgeClass = (status) => {
    switch (status) {
      case 'PAID': 
        return 'bg-admin-success-bg text-admin-success border-admin-success/10';
      case 'PENDING': 
        return 'bg-admin-warning-bg text-admin-warning border-admin-warning/10';
      case 'FAILED': 
        return 'bg-admin-danger-bg text-admin-danger border-admin-danger/10';
      case 'REFUNDED': 
        return 'bg-admin-info-bg text-admin-info border-admin-info/10';
      default: 
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Render clickable header for sortable columns
  const SortableHeader = ({ label, field, rightAlign = false }) => {
    const isActive = sortBy === field;
    return (
      <th 
        onClick={() => onSort(field)}
        className={cn(
          "px-6 py-3 text-xs font-semibold text-admin-text-secondary uppercase tracking-wider cursor-pointer hover:text-admin-text-primary select-none transition-colors",
          rightAlign ? "text-right" : "text-left"
        )}
      >
        <div className={cn("flex items-center gap-1.5", rightAlign ? "justify-end" : "justify-start")}>
          <span>{label}</span>
          <span className="flex-shrink-0">
            {isActive ? (
              sortDir === 'asc' ? (
                <ArrowUp className="h-3 w-3 text-admin-brand" />
              ) : (
                <ArrowDown className="h-3 w-3 text-admin-brand" />
              )
            ) : (
              <ChevronsUpDown className="h-3 w-3 text-admin-text-disabled" />
            )}
          </span>
        </div>
      </th>
    );
  };

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-admin-border bg-admin-surface shadow-sm">
      <table className="min-w-full divide-y divide-admin-border table-auto">
        <thead className="bg-admin-bg/50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider">
              Order ID
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider">
              Thumbnail
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider">
              Payment Status
            </th>
            <SortableHeader label="Total Amount" field="totalAmount" rightAlign />
            <th className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider">
              Items
            </th>
            <SortableHeader label="Placed On" field="placedOn" />
            <th className="px-6 py-3 text-center text-xs font-semibold text-admin-text-secondary uppercase tracking-wider w-24">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-admin-border bg-white">
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-admin-bg/30 transition-colors">
              {/* Order ID */}
              <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-admin-text-primary">
                <Link 
                  to={`/orders/${order.id}`} 
                  className="font-mono hover:text-admin-brand hover:underline transition-colors focus:outline-none"
                >
                  {order.id}
                </Link>
              </td>

              {/* Thumbnail */}
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="h-8 w-8 rounded-lg overflow-hidden border border-admin-border bg-admin-bg flex items-center justify-center flex-shrink-0">
                  {order.primaryImageUrl ? (
                    <img 
                      src={order.primaryImageUrl} 
                      alt={order.id} 
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ShoppingBag className="h-4 w-4 text-admin-text-disabled" />
                  )}
                </div>
              </td>

              {/* Status */}
              <td className="px-6 py-4 whitespace-nowrap">
                <OrderStatusBadge status={order.status} />
              </td>

              {/* Payment Status */}
              <td className="px-6 py-4 whitespace-nowrap">
                <Badge className={getPaymentStatusBadgeClass(order.paymentStatus)}>
                  {order.paymentStatus}
                </Badge>
              </td>

              {/* Total Amount */}
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-bold font-mono text-admin-text-primary">
                {formatCurrency(order.totalAmount)}
              </td>

              {/* Item Count */}
              <td className="px-6 py-4 whitespace-nowrap text-sm text-admin-text-secondary">
                {order.itemCount} {order.itemCount === 1 ? 'item' : 'items'}
              </td>

              {/* Placed On */}
              <td className="px-6 py-4 whitespace-nowrap">
                {formatPlacedOn(order.placedOn)}
              </td>

              {/* Actions */}
              <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                <Link
                  to={`/orders/${order.id}`}
                  title="View details"
                  className="inline-flex p-1.5 rounded-lg text-admin-text-secondary hover:text-admin-text-primary hover:bg-admin-bg transition-colors focus:outline-none"
                >
                  <Eye className="h-4.5 w-4.5" />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
