export const OrderStatusEnum = {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
};

export const OrderStatusDetails = {
  [OrderStatusEnum.PENDING]: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
  [OrderStatusEnum.PROCESSING]: { label: 'Processing', color: 'bg-blue-100 text-blue-800' },
  [OrderStatusEnum.SHIPPED]: { label: 'Shipped', color: 'bg-purple-100 text-purple-800' },
  [OrderStatusEnum.DELIVERED]: { label: 'Delivered', color: 'bg-green-100 text-green-800' },
  [OrderStatusEnum.CANCELLED]: { label: 'Cancelled', color: 'bg-red-100 text-red-800' },
};
