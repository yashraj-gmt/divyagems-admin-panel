import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

export default function VariantEditor({ variants = [], onChange }) {
  
  const handleAddVariant = () => {
    const newVariant = {
      id: Math.random().toString(36).substring(2, 9),
      colorName: '',
      colorHex: '#ffffff',
      sku: '',
      price: '',
      salePrice: '',
      stockQuantity: 10,
      imageUrl: '',
      isActive: true
    };
    onChange([...variants, newVariant]);
  };

  const handleFieldChange = (id, field, value) => {
    const updated = variants.map((v) => {
      if (v.id === id) {
        return { ...v, [field]: value };
      }
      return v;
    });
    onChange(updated);
  };

  const handleRemoveVariant = (id) => {
    onChange(variants.filter((v) => v.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Product Variants</h3>
          <p className="text-sm text-gray-500 mt-1">Configure color/item variants with independent SKUs, prices, stock levels and images.</p>
        </div>
        <button
          type="button"
          onClick={handleAddVariant}
          className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white h-9 px-3 shadow"
        >
          <Plus className="h-4 w-4" />
          Add Variant
        </button>
      </div>

      {variants.length > 0 ? (
        <div className="space-y-4">
          {variants.map((variant, index) => (
            <div 
              key={variant.id} 
              className="border border-gray-200 rounded-xl bg-white p-5 shadow-sm space-y-4 relative"
            >
              <div className="absolute top-4 right-4">
                <button
                  type="button"
                  onClick={() => handleRemoveVariant(variant.id)}
                  className="p-1 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  title="Remove variant"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>

              <div className="font-semibold text-sm text-gray-900">Variant #{index + 1}</div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Color Name */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Color Name</label>
                  <input
                    type="text"
                    value={variant.colorName}
                    onChange={(e) => handleFieldChange(variant.id, 'colorName', e.target.value)}
                    placeholder="e.g. Purple"
                    className="block w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {/* Color Hex Picker */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Color Hex</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={variant.colorHex}
                      onChange={(e) => handleFieldChange(variant.id, 'colorHex', e.target.value)}
                      className="h-8 w-12 border border-gray-300 rounded cursor-pointer p-0"
                    />
                    <input
                      type="text"
                      value={variant.colorHex}
                      onChange={(e) => handleFieldChange(variant.id, 'colorHex', e.target.value)}
                      placeholder="#ffffff"
                      className="block w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 font-mono"
                    />
                  </div>
                </div>

                {/* SKU */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Variant SKU *</label>
                  <input
                    type="text"
                    value={variant.sku}
                    onChange={(e) => handleFieldChange(variant.id, 'sku', e.target.value)}
                    placeholder="SKU Code"
                    className="block w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 font-mono"
                    required
                  />
                </div>

                {/* Stock */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Stock Quantity</label>
                  <input
                    type="number"
                    value={variant.stockQuantity}
                    onChange={(e) => handleFieldChange(variant.id, 'stockQuantity', Number(e.target.value))}
                    min="0"
                    className="block w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {/* Price Override */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Price Override (₹)</label>
                  <input
                    type="number"
                    value={variant.price}
                    onChange={(e) => handleFieldChange(variant.id, 'price', e.target.value)}
                    placeholder="Uses default price"
                    className="block w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {/* Sale Price Override */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Sale Price Override (₹)</label>
                  <input
                    type="number"
                    value={variant.salePrice}
                    onChange={(e) => handleFieldChange(variant.id, 'salePrice', e.target.value)}
                    placeholder="Uses default sale price"
                    className="block w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {/* Image URL */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Image URL</label>
                  <input
                    type="text"
                    value={variant.imageUrl}
                    onChange={(e) => handleFieldChange(variant.id, 'imageUrl', e.target.value)}
                    placeholder="http://..."
                    className="block w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {/* Active Toggle */}
                <div className="flex items-end pb-2">
                  <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer font-medium">
                    <input
                      type="checkbox"
                      checked={variant.isActive}
                      onChange={(e) => handleFieldChange(variant.id, 'isActive', e.target.checked)}
                      className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    Active Variant
                  </label>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="border border-dashed border-gray-200 rounded-lg p-12 text-center flex flex-col items-center justify-center bg-gray-50/50">
          <p className="text-sm font-medium text-gray-500">No variants — this product will be sold as a single item.</p>
        </div>
      )}
    </div>
  );
}
