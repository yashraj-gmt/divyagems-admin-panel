import React, { useState, useEffect } from 'react';
import { X, RefreshCw } from 'lucide-react';
import Select from '../common/Select';
import Input from '../common/Input';
import Textarea from '../common/Textarea';
import { OrderStatusEnum, OrderStatusDetails } from '../../constants/orderStatus';

export default function UpdateStatusModal({
  isOpen,
  onClose,
  onConfirm,
  currentStatus
}) {
  const [status, setStatus] = useState('');
  const [comment, setComment] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [shippingProvider, setShippingProvider] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setStatus(currentStatus || '');
      setComment('');
      setTrackingNumber('');
      setShippingProvider('');
      setErrors({});
    }
  }, [isOpen, currentStatus]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate
    const newErrors = {};
    if (!status) {
      newErrors.status = 'Status is required';
    }
    
    if (status === OrderStatusEnum.SHIPPED) {
      if (!trackingNumber.trim()) {
        newErrors.trackingNumber = 'Tracking number is required when shipped';
      }
      if (!shippingProvider.trim()) {
        newErrors.shippingProvider = 'Shipping provider is required when shipped';
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await onConfirm({
        status,
        comment: comment.trim(),
        trackingNumber: status === OrderStatusEnum.SHIPPED ? trackingNumber.trim() : '',
        shippingProvider: status === OrderStatusEnum.SHIPPED ? shippingProvider.trim() : ''
      });
      onClose();
    } catch (err) {
      setErrors({ submit: err.message || 'Failed to update order status' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity" 
        onClick={onClose} 
      />

      {/* Modal Container */}
      <div className="relative bg-white rounded-2xl shadow-xl border border-admin-border max-w-md w-full overflow-hidden transform transition-all z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-admin-border bg-gray-50/70">
          <h3 className="text-base font-bold text-admin-text-primary">
            Update Order Status
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-admin-text-secondary hover:text-admin-text-primary p-1 rounded-lg hover:bg-admin-bg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            {errors.submit && (
              <div className="p-3.5 bg-admin-danger-bg border border-admin-danger/10 rounded-lg text-admin-danger text-xs font-semibold">
                {errors.submit}
              </div>
            )}

            {/* Status Select */}
            <Select
              label="Order Status"
              id="update-status-select"
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                if (errors.status) setErrors(prev => ({ ...prev, status: null }));
              }}
              error={errors.status}
              required
            >
              <option value="">Select status...</option>
              {Object.entries(OrderStatusDetails).map(([key, details]) => (
                <option key={key} value={key}>
                  {details.label}
                </option>
              ))}
            </Select>

            {/* Optional Comment */}
            <div>
              <Textarea
                label="Comment"
                id="update-status-comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="e.g. Package ready for pickup."
                rows={3}
              />
              <p className="text-xs text-admin-text-secondary mt-1">
                Visible in the order's status history log.
              </p>
            </div>

            {/* Conditional Shipped Fields */}
            {status === OrderStatusEnum.SHIPPED && (
              <div className="p-4 bg-purple-50/40 border border-purple-250/30 rounded-xl space-y-4 animate-in slide-in-from-top-2 duration-200">
                <h4 className="text-xs font-bold text-purple-900 uppercase tracking-wide">
                  Shipping & Tracking Details
                </h4>

                {/* Shipping Provider */}
                <Input
                  label="Shipping Provider"
                  id="update-status-provider"
                  value={shippingProvider}
                  onChange={(e) => {
                    setShippingProvider(e.target.value);
                    if (errors.shippingProvider) setErrors(prev => ({ ...prev, shippingProvider: null }));
                  }}
                  placeholder="e.g. BlueDart, Delhivery"
                  error={errors.shippingProvider}
                  required
                />

                {/* Tracking Number */}
                <Input
                  label="Tracking Number"
                  id="update-status-tracking"
                  value={trackingNumber}
                  onChange={(e) => {
                    setTrackingNumber(e.target.value);
                    if (errors.trackingNumber) setErrors(prev => ({ ...prev, trackingNumber: null }));
                  }}
                  placeholder="e.g. 129384729"
                  error={errors.trackingNumber}
                  required
                />
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-admin-border bg-gray-50/70">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 border border-admin-border hover:bg-admin-bg text-admin-text-secondary hover:text-admin-text-primary rounded-lg text-sm font-semibold transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-admin-brand hover:bg-admin-brand/90 text-white rounded-lg text-sm font-semibold shadow transition-all cursor-pointer disabled:opacity-60"
            >
              {isSubmitting && <RefreshCw className="h-4 w-4 animate-spin" />}
              <span>Update Status</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
