import React from 'react';
import { 
  ArrowUpDown, 
  ChevronUp, 
  ChevronDown, 
  Edit2, 
  Box, 
  Power, 
  Trash2,
  Star,
  Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from '../common/Badge';
import { ProductStatusDetails } from '../../constants/productStatus';
import { formatCurrency } from '../../utils/formatCurrency';
import { cn } from '../../utils/classNames';

export default function ProductTable({
  products,
  isLoading,
  selectedKeys,
  isSelected,
  allSelected,
  someSelected,
  onSelectRow,
  onSelectAll,
  sortConfig,
  onSort,
  onEdit,
  onUpdateStock,
  onToggleStatus,
  onDelete
}) {
  const renderSortIndicator = (key) => {
    if (sortConfig?.key !== key) {
      return <ArrowUpDown className="ml-1 h-3.5 w-3.5 text-admin-text-disabled inline" />;
    }
    return sortConfig.direction === 'asc' 
      ? <ChevronUp className="ml-1 h-3.5 w-3.5 text-admin-brand inline" />
      : <ChevronDown className="ml-1 h-3.5 w-3.5 text-admin-brand inline" />;
  };

  const getStatusBadge = (status) => {
    const details = ProductStatusDetails[status] || { label: status, color: 'bg-admin-bg text-admin-text-secondary' };
    
    // Admin specific semantic token mapping classes
    let colorClass = 'bg-admin-bg text-admin-text-secondary';
    if (status === 'ACTIVE') colorClass = 'bg-admin-success-bg text-admin-success';
    if (status === 'INACTIVE') colorClass = 'bg-admin-danger-bg text-admin-danger';
    if (status === 'DRAFT') colorClass = 'bg-admin-warning-bg text-admin-warning';
    if (status === 'OUT_OF_STOCK') colorClass = 'bg-admin-danger-bg text-admin-danger';

    return <Badge className={colorClass}>{details.label}</Badge>;
  };

  if (isLoading) {
    return (
      <div className="overflow-x-auto rounded-lg border border-admin-border bg-admin-surface">
        <table className="min-w-full divide-y divide-admin-border">
          <thead className="bg-admin-bg">
            <tr>
              <th className="px-6 py-3 w-12"><div className="h-4 w-4 bg-gray-250 rounded animate-pulse"></div></th>
              <th className="px-6 py-3 w-16"></th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase">Product</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase">Category</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase">Price</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase">Stock</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase">Rating</th>
              <th className="px-6 py-3 w-28"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-admin-border">
            {[...Array(5)].map((_, i) => (
              <tr key={i} className="animate-pulse h-14">
                <td className="px-6 py-4"><div className="h-4 w-4 bg-gray-200 rounded"></div></td>
                <td className="px-6 py-4"><div className="h-10 w-10 bg-gray-200 rounded"></div></td>
                <td className="px-6 py-4">
                  <div className="h-4 w-32 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 w-16 bg-gray-200 rounded"></div>
                </td>
                <td className="px-6 py-4"><div className="h-5 w-20 bg-gray-200 rounded"></div></td>
                <td className="px-6 py-4"><div className="h-4 w-16 bg-gray-200 rounded"></div></td>
                <td className="px-6 py-4"><div className="h-4 w-12 bg-gray-200 rounded"></div></td>
                <td className="px-6 py-4"><div className="h-5 w-16 bg-gray-200 rounded"></div></td>
                <td className="px-6 py-4"><div className="h-4 w-12 bg-gray-200 rounded"></div></td>
                <td className="px-6 py-4 flex gap-2"><div className="h-8 w-8 bg-gray-200 rounded"></div><div className="h-8 w-8 bg-gray-200 rounded"></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-admin-border bg-admin-surface">
      {/* Desktop view */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="min-w-full divide-y divide-admin-border">
          <thead className="bg-admin-bg">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider w-12">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(input) => {
                    if (input) input.indeterminate = someSelected;
                  }}
                  onChange={(e) => onSelectAll(e.target.checked)}
                  aria-label="Select all products"
                  className="h-4 w-4 rounded border-admin-border text-admin-brand focus:ring-admin-brand"
                />
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider w-16">
                Image
              </th>
              <th 
                scope="col" 
                onClick={() => onSort('name')}
                className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider cursor-pointer hover:bg-admin-bg h-14"
              >
                Name & SKU {renderSortIndicator('name')}
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider">
                Category
              </th>
              <th 
                scope="col" 
                onClick={() => onSort('price')}
                className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider cursor-pointer hover:bg-admin-bg h-14"
              >
                Price {renderSortIndicator('price')}
              </th>
              <th 
                scope="col" 
                onClick={() => onSort('stock')}
                className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider cursor-pointer hover:bg-admin-bg h-14"
              >
                Stock {renderSortIndicator('stock')}
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider">
                Status
              </th>
              <th 
                scope="col" 
                onClick={() => onSort('rating')}
                className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider cursor-pointer hover:bg-admin-bg h-14"
              >
                Rating {renderSortIndicator('rating')}
              </th>
              <th scope="col" className="relative px-6 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-admin-surface divide-y divide-admin-border">
            {products.map((product) => {
              const isRowSelected = isSelected(product.id);
              const hasDiscount = product.salePrice && product.salePrice < product.price;
              const discountPercent = hasDiscount 
                ? Math.round(((product.price - product.salePrice) / product.price) * 100)
                : 0;

              const isOutOfStock = product.stockQuantity === 0;
              const isLowStock = product.stockQuantity <= (product.lowStockThreshold || 5);

              return (
                <tr key={product.id} className={cn("hover:bg-admin-bg h-14 transition-colors", isRowSelected && "bg-admin-brand-light/30")}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={isRowSelected}
                      onChange={() => onSelectRow(product.id)}
                      aria-label={`Select ${product.name}`}
                      className="h-4 w-4 rounded border-admin-border text-admin-brand focus:ring-admin-brand"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <img
                      className="h-10 w-10 rounded object-cover bg-admin-bg"
                      src={product.primaryImageUrl || 'https://via.placeholder.com/40'}
                      alt={product.name}
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-admin-text-primary text-sm">{product.name}</span>
                      <div className="flex gap-1 flex-shrink-0">
                        {product.isFeatured && (
                          <Star className="h-4 w-4 fill-admin-accent text-admin-accent" title="Featured" />
                        )}
                        {product.isNewArrival && (
                          <Sparkles className="h-4 w-4 text-purple-600 fill-purple-100" title="New Arrival" />
                        )}
                      </div>
                    </div>
                    <span className="block text-xs font-mono text-admin-text-secondary mt-0.5">{product.sku}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-admin-text-secondary">
                    {product.category?.name || product.categorySlug || 'Uncategorized'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-admin-text-primary">
                    {hasDiscount ? (
                      <div className="flex flex-col">
                        <span className="font-semibold">{formatCurrency(product.salePrice)}</span>
                        <span className="text-xs text-admin-text-disabled line-through">was {formatCurrency(product.price)}</span>
                        <span className="text-xs font-semibold text-admin-success mt-0.5">-{discountPercent}%</span>
                      </div>
                    ) : (
                      <span className="font-semibold">{formatCurrency(product.price)}</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex flex-col">
                      <span className={cn(
                        "font-semibold",
                        isOutOfStock ? "text-admin-danger" : isLowStock ? "text-admin-warning" : "text-admin-text-primary"
                      )}>
                        {product.stockQuantity} units
                      </span>
                      {isOutOfStock ? (
                        <span className="text-[10px] font-bold text-admin-danger uppercase tracking-wide">Out of Stock</span>
                      ) : isLowStock ? (
                        <span className="text-[10px] font-bold text-admin-warning uppercase tracking-wide">Low Stock</span>
                      ) : null}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(product.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-admin-text-secondary">
                    {product.averageRating ? (
                      <div className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-admin-accent text-admin-accent" />
                        <span className="font-semibold text-admin-text-primary">{product.averageRating.toFixed(1)}</span>
                        <span className="text-xs text-admin-text-disabled">({product.totalReviews || 0})</span>
                      </div>
                    ) : (
                      <span className="text-admin-text-disabled">No reviews</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/products/${product.id}/edit`}
                        className="p-1.5 rounded-lg text-admin-text-secondary hover:text-admin-brand hover:bg-admin-bg transition-colors"
                        title="Edit"
                      >
                        <Edit2 className="h-4 w-4" />
                      </Link>
                      <button
                        onClick={() => onUpdateStock(product)}
                        className="p-1.5 rounded-lg text-admin-text-secondary hover:text-admin-brand hover:bg-admin-bg transition-colors"
                        title="Update Stock"
                      >
                        <Box className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onToggleStatus(product)}
                        className="p-1.5 rounded-lg text-admin-text-secondary hover:text-admin-brand hover:bg-admin-bg transition-colors"
                        title="Toggle Status"
                      >
                        <Power className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onDelete(product)}
                        className="p-1.5 rounded-lg text-admin-text-secondary hover:text-admin-danger hover:bg-admin-bg transition-colors"
                        title="Delete / Deactivate"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Card View (below 640px) */}
      <div className="block sm:hidden divide-y divide-admin-border bg-admin-surface">
        {products.map((product) => {
          const isRowSelected = isSelected(product.id);
          const hasDiscount = product.salePrice && product.salePrice < product.price;
          const discountPercent = hasDiscount 
            ? Math.round(((product.price - product.salePrice) / product.price) * 100)
            : 0;

          const isOutOfStock = product.stockQuantity === 0;
          const isLowStock = product.stockQuantity <= (product.lowStockThreshold || 5);

          return (
            <div 
              key={product.id} 
              className={cn(
                "p-4 space-y-3 hover:bg-admin-bg/50 relative transition-colors", 
                isRowSelected && "bg-admin-brand-light/35"
              )}
            >
              {/* Header inside Card */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isRowSelected}
                    onChange={() => onSelectRow(product.id)}
                    aria-label={`Select ${product.name}`}
                    className="h-4 w-4 rounded border-admin-border text-admin-brand focus:ring-admin-brand"
                  />
                  <span className="text-xs font-mono text-admin-text-secondary">{product.sku}</span>
                </div>
                <div>{getStatusBadge(product.status)}</div>
              </div>

              {/* Product Info Row */}
              <div className="flex gap-3">
                <img
                  className="h-12 w-12 rounded object-cover bg-admin-bg flex-shrink-0"
                  src={product.primaryImageUrl || 'https://via.placeholder.com/40'}
                  alt={product.name}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-semibold text-sm text-admin-text-primary leading-tight">
                      {product.name}
                    </span>
                    <div className="flex gap-1 flex-shrink-0">
                      {product.isFeatured && (
                        <Star className="h-3.5 w-3.5 fill-admin-accent text-admin-accent" />
                      )}
                      {product.isNewArrival && (
                        <Sparkles className="h-3.5 w-3.5 text-purple-650 fill-purple-100" />
                      )}
                    </div>
                  </div>
                  <span className="text-xs text-admin-text-secondary mt-0.5 block">
                    {product.category?.name || product.categorySlug || 'Uncategorized'}
                  </span>
                </div>
              </div>

              {/* Data parameters Grid */}
              <div className="grid grid-cols-3 gap-2 py-1 text-xs border-t border-b border-admin-border/50">
                <div>
                  <div className="text-admin-text-disabled font-semibold uppercase tracking-wider text-[9px]">Price</div>
                  <div className="mt-0.5">
                    {hasDiscount ? (
                      <span className="font-semibold text-admin-text-primary">{formatCurrency(product.salePrice)}</span>
                    ) : (
                      <span className="font-semibold text-admin-text-primary">{formatCurrency(product.price)}</span>
                    )}
                  </div>
                </div>
                
                <div>
                  <div className="text-admin-text-disabled font-semibold uppercase tracking-wider text-[9px]">Stock</div>
                  <div className={cn(
                    "font-semibold mt-0.5",
                    isOutOfStock ? "text-admin-danger" : isLowStock ? "text-admin-warning" : "text-admin-text-primary"
                  )}>
                    {product.stockQuantity} u
                  </div>
                </div>

                <div>
                  <div className="text-admin-text-disabled font-semibold uppercase tracking-wider text-[9px]">Rating</div>
                  <div className="flex items-center gap-0.5 mt-0.5">
                    <Star className="h-3 w-3 fill-admin-accent text-admin-accent" />
                    <span className="font-semibold text-admin-text-primary">
                      {product.averageRating ? product.averageRating.toFixed(1) : '-'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action buttons footer */}
              <div className="flex items-center justify-end gap-1.5 pt-1">
                <Link
                  to={`/products/${product.id}/edit`}
                  className="p-2 rounded-lg text-admin-text-secondary hover:text-admin-brand hover:bg-admin-bg transition-colors"
                  aria-label="Edit product"
                >
                  <Edit2 className="h-4 w-4" />
                </Link>
                <button
                  onClick={() => onUpdateStock(product)}
                  className="p-2 rounded-lg text-admin-text-secondary hover:text-admin-brand hover:bg-admin-bg transition-colors"
                  aria-label="Update Stock"
                >
                  <Box className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onToggleStatus(product)}
                  className="p-2 rounded-lg text-admin-text-secondary hover:text-admin-brand hover:bg-admin-bg transition-colors"
                  aria-label="Toggle status"
                >
                  <Power className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onDelete(product)}
                  className="p-2 rounded-lg text-admin-text-secondary hover:text-admin-danger hover:bg-admin-bg transition-colors"
                  aria-label="Delete product"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
