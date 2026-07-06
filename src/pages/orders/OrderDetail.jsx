import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ChevronRight, 
  Copy, 
  MapPin, 
  CreditCard, 
  Truck, 
  FileText, 
  Phone, 
  ArrowLeft,
  Calendar,
  Check
} from 'lucide-react';
import OrderStatusBadge from '../../components/orders/OrderStatusBadge';
import OrderTimeline from '../../components/orders/OrderTimeline';
import UpdateStatusModal from '../../components/orders/UpdateStatusModal';
import CancelOrderModal from '../../components/orders/CancelOrderModal';
import Badge from '../../components/common/Badge';
import useToast from '../../hooks/useToast';
import { orderService } from '../../services/orderService';
import { OrderStatusEnum } from '../../constants/orderStatus';
import { formatCurrency } from '../../utils/formatCurrency';
import { cn } from '../../utils/classNames';

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  // Modal States
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [isCancelOpen, setIsCancelOpen] = useState(false);

  // Fetch Order Details
  const fetchOrderDetails = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await orderService.getById(id);
      setOrder(data);
    } catch (err) {
      addToast(err.message || 'Failed to load order details', 'error');
      navigate('/orders');
    } finally {
      setIsLoading(false);
    }
  }, [id, navigate, addToast]);

  useEffect(() => {
    fetchOrderDetails();
  }, [fetchOrderDetails]);

  // Handle Order Status Update
  const handleUpdateStatus = async (payload) => {
    try {
      const updated = await orderService.updateStatus(id, payload);
      setOrder(updated);
      addToast(`Order status updated to ${payload.status}`, 'success');
      await fetchOrderDetails();
    } catch (err) {
      addToast(err.message || 'Failed to update order status', 'error');
      throw err;
    }
  };

  // Handle Order Cancellation
  const handleCancelOrder = async (payload) => {
    try {
      const updated = await orderService.cancel(id, payload);
      setOrder(updated);
      addToast('Order cancelled successfully', 'success');
      await fetchOrderDetails();
    } catch (err) {
      addToast(err.message || 'Failed to cancel order', 'error');
      throw err;
    }
  };

  // Copy tracking number logic
  const handleCopyTracking = (num) => {
    if (!num) return;
    navigator.clipboard.writeText(num);
    setCopied(true);
    addToast('Tracking number copied to clipboard', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  // Helper to render Address blocks
  const renderAddressBlock = (address) => {
    if (!address) return null;
    return (
      <div className="space-y-1 text-sm text-admin-text-secondary leading-relaxed font-medium">
        <p className="font-bold text-admin-text-primary text-base">{address.name}</p>
        <p>{address.addressLine1}</p>
        {address.addressLine2 && <p>{address.addressLine2}</p>}
        <p>{address.city}, {address.state} - {address.postalCode}</p>
        <p>{address.country}</p>
        {address.phone && (
          <div className="flex items-center gap-1.5 mt-2.5 pt-2 border-t border-admin-border/50 text-xs text-admin-text-secondary">
            <Phone className="h-3.5 w-3.5 text-admin-text-disabled" />
            <span>{address.phone}</span>
          </div>
        )}
      </div>
    );
  };

  // Check if billing address is same as shipping
  const isBillingSameAsShipping = !order?.billingAddress;

  // Determine if Cancel action is permitted
  const canCancel = order && 
    order.status !== OrderStatusEnum.DELIVERED && 
    order.status !== OrderStatusEnum.CANCELLED;

  if (isLoading) {
    return (
      <div className="p-6 space-y-6 max-w-7xl mx-auto animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-1/4" />
        <div className="flex justify-between items-center">
          <div className="h-10 bg-gray-250 rounded w-1/3" />
          <div className="h-10 bg-gray-200 rounded w-24" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="h-48 bg-white border border-gray-200 rounded-xl" />
            <div className="h-64 bg-white border border-gray-200 rounded-xl" />
          </div>
          <div className="space-y-6">
            <div className="h-40 bg-white border border-gray-200 rounded-xl" />
            <div className="h-40 bg-white border border-gray-200 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!order) return null;

  return (
    <div className="space-y-6 p-1.5 sm:p-6 pb-12 max-w-7xl mx-auto">
      {/* BREADCRUMB & NAV */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <Link to="/orders" className="hover:text-admin-brand transition-colors inline-flex items-center gap-1">
            <ArrowLeft className="h-3 w-3" />
            <span>Orders</span>
          </Link>
          <ChevronRight className="h-3 w-3 text-admin-text-disabled" />
          <span className="text-gray-900 font-mono">{order.id}</span>
        </div>
      </div>

      {/* HEADER ACTION HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-5 rounded-2xl border border-admin-border shadow-sm">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold font-mono text-admin-text-primary tracking-tight">
            {order.id}
          </h1>
          <OrderStatusBadge status={order.status} />
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          {/* Cancel Order Action */}
          {canCancel && (
            <button
              onClick={() => setIsCancelOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-admin-danger/35 hover:bg-admin-danger-bg text-admin-danger font-semibold text-sm px-4 py-2.5 transition-colors cursor-pointer"
            >
              Cancel Order
            </button>
          )}

          {/* Update Status Action */}
          <button
            onClick={() => setIsUpdateOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-admin-brand hover:bg-admin-brand/90 text-white font-semibold text-sm px-4 py-2.5 shadow transition-all cursor-pointer"
          >
            Update Status
          </button>
        </div>
      </div>

      {/* GRID LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: TIMELINE & ITEMS */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* TIMELINE STEPS */}
          <div className="bg-white p-6 rounded-2xl border border-admin-border shadow-sm">
            <h3 className="text-sm font-bold text-admin-text-primary uppercase tracking-wider mb-6 flex items-center gap-2 border-b border-admin-border/50 pb-3">
              <Calendar className="h-4.5 w-4.5 text-admin-text-secondary" />
              <span>Status Timeline / Audit Trail</span>
            </h3>
            <OrderTimeline history={order.statusHistory} />
          </div>

          {/* ITEMS TABLE */}
          <div className="bg-white rounded-2xl border border-admin-border shadow-sm overflow-hidden">
            <div className="p-6 border-b border-admin-border bg-gray-50/50">
              <h3 className="text-sm font-bold text-admin-text-primary uppercase tracking-wider flex items-center gap-2">
                <FileText className="h-4.5 w-4.5 text-admin-text-secondary" />
                <span>Order Items & Breakdown</span>
              </h3>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left divide-y divide-admin-border">
                <thead className="bg-admin-bg/30 text-xs font-semibold text-admin-text-secondary uppercase">
                  <tr>
                    <th className="px-6 py-3">Product</th>
                    <th className="px-6 py-3 text-center">Qty</th>
                    <th className="px-6 py-3 text-right">Price</th>
                    <th className="px-6 py-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-admin-border">
                  {order.items.map((item) => (
                    <tr key={item.id} className="hover:bg-admin-bg/10 transition-colors">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg overflow-hidden border border-admin-border flex-shrink-0 bg-admin-bg">
                          {item.productImageUrl ? (
                            <img 
                              src={item.productImageUrl} 
                              alt={item.name} 
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="h-full w-full bg-gray-150 flex items-center justify-center text-xs font-bold text-gray-400">
                              No Pic
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-admin-text-primary truncate">
                            {item.name}
                          </p>
                          {item.variantName && (
                            <p className="text-xs text-admin-text-secondary font-medium">
                              Variant: {item.variantName}
                            </p>
                          )}
                          <code className="text-xxs font-mono bg-admin-bg border border-admin-border/50 text-admin-text-secondary px-1 py-0.5 rounded mt-0.5 inline-block">
                            {item.sku}
                          </code>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center text-admin-text-primary font-medium">
                        {item.quantity}
                      </td>
                      <td className="px-6 py-4 text-right text-admin-text-secondary font-mono">
                        {formatCurrency(item.unitPrice)}
                      </td>
                      <td className="px-6 py-4 text-right text-admin-text-primary font-bold font-mono">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* BREAKDOWN SECTION */}
            <div className="border-t border-admin-border bg-gray-50/30 p-6 space-y-3 max-w-md ml-auto">
              <div className="flex justify-between text-sm text-admin-text-secondary font-medium">
                <span>Subtotal:</span>
                <span className="font-mono">{formatCurrency(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-admin-text-secondary font-medium">
                <span>Shipping Charge:</span>
                <span className="font-mono">{formatCurrency(order.shippingCharge)}</span>
              </div>
              
              {order.discountAmount > 0 && (
                <div className="flex justify-between text-sm text-admin-success font-semibold">
                  <span className="flex items-center gap-1">
                    <span>Discount:</span>
                    {order.couponCode && (
                      <span className="text-xs font-mono uppercase bg-admin-success-bg border border-admin-success/20 px-1 py-0.2 rounded">
                        {order.couponCode}
                      </span>
                    )}
                  </span>
                  <span className="font-mono">-{formatCurrency(order.discountAmount)}</span>
                </div>
              )}

              <div className="flex justify-between text-sm text-admin-text-secondary font-medium">
                <span>Estimated Tax:</span>
                <span className="font-mono">{formatCurrency(order.taxAmount)}</span>
              </div>

              <div className="flex justify-between text-base font-bold text-admin-text-primary pt-3 border-t border-admin-border/70">
                <span>Total Amount:</span>
                <span className="font-mono text-lg">{formatCurrency(order.totalAmount)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: CARDS INFO */}
        <div className="space-y-6">
          
          {/* CUSTOMER & SHIPPING INFO */}
          <div className="bg-white p-5 rounded-2xl border border-admin-border shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-admin-text-secondary uppercase tracking-wider flex items-center gap-2 border-b border-admin-border/50 pb-2">
              <MapPin className="h-4 w-4" />
              <span>Customer & Shipping Address</span>
            </h3>
            <div className="p-4 bg-gray-50 rounded-xl border border-admin-border/60">
              {renderAddressBlock(order.shippingAddress)}
            </div>
          </div>

          {/* BILLING ADDRESS INFO */}
          <div className="bg-white p-5 rounded-2xl border border-admin-border shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-admin-text-secondary uppercase tracking-wider flex items-center gap-2 border-b border-admin-border/50 pb-2">
              <FileText className="h-4 w-4" />
              <span>Billing Address</span>
            </h3>
            {isBillingSameAsShipping ? (
              <p className="text-sm text-admin-text-secondary font-medium pl-2 italic">
                Same as shipping address
              </p>
            ) : (
              <div className="p-4 bg-gray-50 rounded-xl border border-admin-border/60">
                {renderAddressBlock(order.billingAddress)}
              </div>
            )}
          </div>

          {/* PAYMENT DETAILS */}
          <div className="bg-white p-5 rounded-2xl border border-admin-border shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-admin-text-secondary uppercase tracking-wider flex items-center gap-2 border-b border-admin-border/50 pb-2">
              <CreditCard className="h-4 w-4" />
              <span>Payment Info</span>
            </h3>
            <div className="space-y-3.5">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-admin-text-secondary">Method:</span>
                <Badge className="bg-admin-bg border-admin-border text-admin-text-primary">
                  {order.paymentMethod}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-admin-text-secondary">Payment Status:</span>
                <Badge 
                  className={cn(
                    order.paymentStatus === 'PAID' && 'bg-admin-success-bg text-admin-success border-admin-success/15',
                    order.paymentStatus === 'PENDING' && 'bg-admin-warning-bg text-admin-warning border-admin-warning/15',
                    order.paymentStatus === 'FAILED' && 'bg-admin-danger-bg text-admin-danger border-admin-danger/15',
                    order.paymentStatus === 'REFUNDED' && 'bg-admin-info-bg text-admin-info border-admin-info/15'
                  )}
                >
                  {order.paymentStatus}
                </Badge>
              </div>

              {/* Show razorpayOrderId if pending online payment */}
              {order.paymentMethod === 'ONLINE' && order.paymentStatus === 'PENDING' && order.razorpayOrderId && (
                <div className="pt-2 border-t border-admin-border/50">
                  <span className="block text-xs font-semibold text-admin-text-disabled uppercase">Razorpay Order ID</span>
                  <code className="text-xs font-mono text-admin-text-primary bg-admin-bg px-1.5 py-0.5 rounded border border-admin-border/50 mt-1 inline-block">
                    {order.razorpayOrderId}
                  </code>
                </div>
              )}
            </div>
          </div>

          {/* SHIPPING/TRACKING CARDS */}
          <div className="bg-white p-5 rounded-2xl border border-admin-border shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-admin-text-secondary uppercase tracking-wider flex items-center gap-2 border-b border-admin-border/50 pb-2">
              <Truck className="h-4 w-4" />
              <span>Shipping & Tracking</span>
            </h3>
            
            {order.trackingNumber ? (
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-admin-text-secondary">Provider:</span>
                  <span className="text-sm font-bold text-admin-text-primary">{order.shippingProvider}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-admin-text-secondary">Tracking No:</span>
                  <div className="flex items-center gap-1.5">
                    <code className="text-xs font-mono text-admin-text-primary bg-admin-bg px-1.5 py-0.5 rounded border border-admin-border/50">
                      {order.trackingNumber}
                    </code>
                    <button
                      onClick={() => handleCopyTracking(order.trackingNumber)}
                      className="text-admin-text-secondary hover:text-admin-text-primary p-1 rounded hover:bg-admin-bg transition-colors"
                      title="Copy Tracking Number"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-admin-success" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {order.estimatedDelivery && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-admin-text-secondary">Est. Delivery:</span>
                    <span className="text-sm font-medium text-admin-text-primary">{new Date(order.estimatedDelivery).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-4 bg-gray-50/60 rounded-xl border border-dashed border-admin-border flex flex-col items-center">
                <p className="text-xs text-admin-text-secondary font-medium">No tracking info yet.</p>
                <p className="text-xxs text-admin-text-disabled mt-0.5">Add it via Update Status modal when shipped.</p>
              </div>
            )}
          </div>

          {/* ADMIN COMMENT / NOTES */}
          {order.notes && (
            <div className="bg-white p-5 rounded-2xl border border-admin-border shadow-sm space-y-3">
              <h3 className="text-xs font-bold text-admin-text-secondary uppercase tracking-wider flex items-center gap-2 border-b border-admin-border/50 pb-2">
                <FileText className="h-4 w-4" />
                <span>Customer Notes</span>
              </h3>
              <p className="text-sm text-admin-text-primary bg-yellow-50/40 p-3 rounded-lg border border-yellow-250/20 leading-relaxed font-medium">
                "{order.notes}"
              </p>
            </div>
          )}
        </div>

      </div>

      {/* MODALS */}
      <UpdateStatusModal
        isOpen={isUpdateOpen}
        onClose={() => setIsUpdateOpen(false)}
        onConfirm={handleUpdateStatus}
        currentStatus={order.status}
      />

      <CancelOrderModal
        isOpen={isCancelOpen}
        onClose={() => setIsCancelOpen(false)}
        onConfirm={handleCancelOrder}
      />
    </div>
  );
}
