import React, { useState, useEffect } from 'react';
import { AlertTriangle, X, RefreshCw } from 'lucide-react';
import Textarea from '../common/Textarea';

export default function CancelOrderModal({
  isOpen,
  onClose,
  onConfirm
}) {
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setReason('');
      setError(null);
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      await onConfirm({
        reason: reason.trim() || 'Cancelled by admin'
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to cancel the order');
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
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-admin-text-secondary hover:text-admin-text-primary p-1 rounded-lg hover:bg-admin-bg transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="flex flex-col items-center text-center">
            {/* Warning Alert Icon */}
            <div className="h-12 w-12 rounded-full bg-admin-danger-bg text-admin-danger flex items-center justify-center mb-4 ring-8 ring-admin-danger-bg/50">
              <AlertTriangle className="h-6 w-6" />
            </div>

            <h3 className="text-lg font-bold text-admin-text-primary">
              Cancel this order?
            </h3>
            <p className="text-sm text-admin-text-secondary mt-1 max-w-xs">
              This action cannot be undone. The customer will be notified of the cancellation.
            </p>
          </div>

          <div className="mt-5 space-y-4 text-left">
            {error && (
              <div className="p-3.5 bg-admin-danger-bg border border-admin-danger/10 rounded-lg text-admin-danger text-xs font-semibold">
                {error}
              </div>
            )}

            {/* Optional Reason Textarea */}
            <Textarea
              label="Cancellation Reason"
              id="cancel-order-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g. Customer requested cancellation before dispatch."
              rows={3}
            />
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-admin-border">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 border border-admin-border hover:bg-admin-bg text-admin-text-secondary hover:text-admin-text-primary rounded-lg text-sm font-semibold transition-colors cursor-pointer"
            >
              Keep Order
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-admin-danger hover:bg-admin-danger/90 text-white rounded-lg text-sm font-semibold shadow transition-all cursor-pointer disabled:opacity-60"
            >
              {isSubmitting && <RefreshCw className="h-4 w-4 animate-spin" />}
              <span>Cancel Order</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
