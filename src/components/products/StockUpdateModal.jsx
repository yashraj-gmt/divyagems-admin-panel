import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import { Package } from 'lucide-react';

export default function StockUpdateModal({ isOpen, onClose, product, onUpdate }) {
  const [stock, setStock] = useState(0);

  useEffect(() => {
    if (product) setStock(product.stockQuantity ?? 0);
  }, [product]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(product.id, stock);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Update Stock" maxWidth="max-w-sm">
      {product && (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Product info */}
          <div className="flex items-start gap-3 rounded-lg bg-admin-bg border border-admin-border px-4 py-3">
            <div className="rounded-lg bg-admin-brand-light p-2 flex-shrink-0">
              <Package className="h-4 w-4 text-admin-brand" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-admin-text-primary truncate">{product.name}</p>
              <p className="text-xs font-mono text-admin-text-secondary mt-0.5">SKU: {product.sku}</p>
            </div>
          </div>

          {/* Stock input */}
          <div>
            <label
              htmlFor="stock-qty"
              className="block text-xs font-semibold text-admin-text-secondary uppercase tracking-wider mb-1.5"
            >
              Stock Quantity
            </label>
            <input
              type="number"
              id="stock-qty"
              min="0"
              value={stock}
              onChange={(e) => setStock(Math.max(0, Number(e.target.value)))}
              className="block w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm font-semibold text-admin-text-primary focus:border-admin-brand focus:outline-none focus:ring-1 focus:ring-admin-brand"
              required
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-admin-border bg-admin-surface hover:bg-admin-bg text-admin-text-secondary font-semibold text-sm h-10 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-lg bg-admin-brand hover:bg-admin-brand/90 text-white font-semibold text-sm h-10 shadow transition-colors"
            >
              Save Changes
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
