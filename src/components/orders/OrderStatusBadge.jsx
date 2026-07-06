import React from 'react';
import Badge from '../common/Badge';
import { OrderStatusDetails } from '../../constants/orderStatus';

export default function OrderStatusBadge({ status, className }) {
  const details = OrderStatusDetails[status] || { label: status, color: 'bg-gray-100 text-gray-800' };

  return (
    <Badge className={details.color + (className ? ` ${className}` : '')}>
      {details.label}
    </Badge>
  );
}
