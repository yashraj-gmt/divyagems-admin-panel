import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Upload, Plus, AlertCircle, RefreshCw } from 'lucide-react';

import FilterBar from '../../components/common/FilterBar';
import SearchInput from '../../components/common/SearchInput';
import ProductTable from '../../components/products/ProductTable';
import Pagination from '../../components/common/Pagination';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import StockUpdateModal from '../../components/products/StockUpdateModal';

import usePagination from '../../hooks/usePagination';
import useTableSelection from '../../hooks/useTableSelection';
import useDisclosure from '../../hooks/useDisclosure';
import useToast from '../../hooks/useToast';

import { ProductStatusEnum } from '../../constants/productStatus';
import { formatCurrency } from '../../utils/formatCurrency';

// MOCK CATEGORIES
const mockCategories = [
  { slug: 'healing-crystals', name: 'Healing Crystals' },
  { slug: 'gemstone-spheres', name: 'Gemstone Spheres' },
  { slug: 'tumbled-stones', name: 'Tumbled Stones' },
  { slug: 'pendants', name: 'Pendants' },
];

// MOCK PRODUCTS
const initialProducts = [
  {
    id: 1,
    name: 'Amethyst Cluster',
    sku: 'AM-CL-01',
    categorySlug: 'healing-crystals',
    category: { name: 'Healing Crystals' },
    price: 1500,
    salePrice: 1250,
    stockQuantity: 15,
    lowStockThreshold: 5,
    status: ProductStatusEnum.ACTIVE,
    averageRating: 4.8,
    totalReviews: 24,
    isFeatured: true,
    isNewArrival: false,
    primaryImageUrl: 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=80&auto=format&fit=crop&q=60',
    created: '2023-10-01T08:00:00Z'
  },
  {
    id: 2,
    name: 'Rose Quartz Sphere',
    sku: 'RQ-SP-02',
    categorySlug: 'gemstone-spheres',
    category: { name: 'Gemstone Spheres' },
    price: 2400,
    salePrice: null,
    stockQuantity: 4, // Low stock
    lowStockThreshold: 5,
    status: ProductStatusEnum.ACTIVE,
    averageRating: 4.5,
    totalReviews: 18,
    isFeatured: true,
    isNewArrival: true,
    primaryImageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=80&auto=format&fit=crop&q=60',
    created: '2023-10-05T10:30:00Z'
  },
  {
    id: 3,
    name: 'Clear Quartz Point',
    sku: 'CQ-PT-03',
    categorySlug: 'healing-crystals',
    category: { name: 'Healing Crystals' },
    price: 800,
    salePrice: 680,
    stockQuantity: 0, // Out of stock
    lowStockThreshold: 3,
    status: ProductStatusEnum.OUT_OF_STOCK,
    averageRating: 4.2,
    totalReviews: 12,
    isFeatured: false,
    isNewArrival: false,
    primaryImageUrl: 'https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?w=80&auto=format&fit=crop&q=60',
    created: '2023-09-20T14:15:00Z'
  },
  {
    id: 4,
    name: 'Citrine Tumbled Stones',
    sku: 'CT-TS-04',
    categorySlug: 'tumbled-stones',
    category: { name: 'Tumbled Stones' },
    price: 450,
    salePrice: null,
    stockQuantity: 50,
    lowStockThreshold: 10,
    status: ProductStatusEnum.ACTIVE,
    averageRating: 4.7,
    totalReviews: 35,
    isFeatured: false,
    isNewArrival: true,
    primaryImageUrl: 'https://images.unsplash.com/photo-1615111784767-4d7c415f3ec7?w=80&auto=format&fit=crop&q=60',
    created: '2023-10-10T09:00:00Z'
  },
  {
    id: 5,
    name: 'Lapis Lazuli Pendant',
    sku: 'LL-PD-05',
    categorySlug: 'pendants',
    category: { name: 'Pendants' },
    price: 1800,
    salePrice: 1530,
    stockQuantity: 8,
    lowStockThreshold: 5,
    status: ProductStatusEnum.DRAFT,
    averageRating: null,
    totalReviews: 0,
    isFeatured: false,
    isNewArrival: false,
    primaryImageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=80&auto=format&fit=crop&q=60',
    created: '2023-10-12T16:00:00Z'
  },
  {
    id: 6,
    name: 'Black Tourmaline Log',
    sku: 'BT-LG-06',
    categorySlug: 'healing-crystals',
    category: { name: 'Healing Crystals' },
    price: 1200,
    salePrice: null,
    stockQuantity: 2, // Low Stock
    lowStockThreshold: 5,
    status: ProductStatusEnum.INACTIVE,
    averageRating: 4.9,
    totalReviews: 40,
    isFeatured: true,
    isNewArrival: false,
    primaryImageUrl: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=80&auto=format&fit=crop&q=60',
    created: '2023-08-15T11:00:00Z'
  }
];

export default function ProductList() {
  const { addToast } = useToast();
  const [products, setProducts] = useState(initialProducts);
  const [isLoading, setIsLoading] = useState(true);

  // Filter States
  const [filters, setFilters] = useState({
    search: '',
    categorySlug: '',
    status: '',
    isFeatured: false,
    isNewArrival: false,
    minPrice: '',
    maxPrice: ''
  });

  // Sorting State
  const [sortConfig, setSortConfig] = useState({
    key: 'name',
    direction: 'asc'
  });

  // Pagination State
  const { page, pageSize, setPage, setPageSize, reset: resetPagination } = usePagination(1, 10);

  // Selection Hook
  const {
    selectedKeys,
    isSelected,
    allSelected,
    someSelected,
    handleSelectRow,
    handleSelectAll,
    clearSelection
  } = useTableSelection(products, 'id');

  // Dialog Disclosures
  const deleteDialog = useDisclosure();
  const toggleStatusDialog = useDisclosure();
  const stockModal = useDisclosure();

  // Selected item references for actions
  const [targetProduct, setTargetProduct] = useState(null);

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    resetPagination();
  };

  const handleClearFilter = (key) => {
    let defaultValue = '';
    if (key === 'isFeatured' || key === 'isNewArrival') defaultValue = false;
    handleFilterChange(key, defaultValue);
  };

  const handleClearAllFilters = () => {
    setFilters({
      search: '',
      categorySlug: '',
      status: '',
      isFeatured: false,
      isNewArrival: false,
      minPrice: '',
      maxPrice: ''
    });
    resetPagination();
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Filter labels for active chips
  const filterLabels = useMemo(() => {
    const labels = {};
    if (filters.search) labels.search = `Search: "${filters.search}"`;
    if (filters.categorySlug) {
      const cat = mockCategories.find(c => c.slug === filters.categorySlug);
      labels.categorySlug = `Category: ${cat ? cat.name : filters.categorySlug}`;
    }
    if (filters.status) labels.status = `Status: ${filters.status}`;
    if (filters.isFeatured) labels.isFeatured = 'Featured Only';
    if (filters.isNewArrival) labels.isNewArrival = 'New Arrival';
    if (filters.minPrice || filters.maxPrice) {
      labels.minPrice = `Price: ₹${filters.minPrice || '0'} - ₹${filters.maxPrice || '∞'}`;
    }
    return labels;
  }, [filters]);

  // Client-side filtering & sorting
  const filteredProducts = useMemo(() => {
    let items = [...products];

    // Search filter
    if (filters.search) {
      const query = filters.search.toLowerCase();
      items = items.filter(
        item => item.name.toLowerCase().includes(query) || item.sku.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (filters.categorySlug) {
      items = items.filter(item => item.categorySlug === filters.categorySlug);
    }

    // Status filter
    if (filters.status) {
      items = items.filter(item => item.status === filters.status);
    }

    // Featured filter
    if (filters.isFeatured) {
      items = items.filter(item => item.isFeatured);
    }

    // New arrival filter
    if (filters.isNewArrival) {
      items = items.filter(item => item.isNewArrival);
    }

    // Price range filters
    if (filters.minPrice) {
      const min = Number(filters.minPrice);
      items = items.filter(item => (item.salePrice || item.price) >= min);
    }
    if (filters.maxPrice) {
      const max = Number(filters.maxPrice);
      items = items.filter(item => (item.salePrice || item.price) <= max);
    }

    // Sorting
    if (sortConfig.key) {
      items.sort((a, b) => {
        let valA = a[sortConfig.key];
        let valB = b[sortConfig.key];

        // Handle Price sorting (checking salePrice first)
        if (sortConfig.key === 'price') {
          valA = a.salePrice || a.price;
          valB = b.salePrice || b.price;
        }

        if (valA === null || valA === undefined) return 1;
        if (valB === null || valB === undefined) return -1;

        if (typeof valA === 'string') {
          return sortConfig.direction === 'asc' 
            ? valA.localeCompare(valB)
            : valB.localeCompare(valA);
        } else {
          return sortConfig.direction === 'asc'
            ? valA - valB
            : valB - valA;
        }
      });
    }

    return items;
  }, [products, filters, sortConfig]);

  // Paginated chunk
  const paginatedProducts = useMemo(() => {
    const startIdx = (page - 1) * pageSize;
    return filteredProducts.slice(startIdx, startIdx + pageSize);
  }, [filteredProducts, page, pageSize]);

  // Check if filters are dirty
  const isFiltered = Object.values(filters).some(val => val !== '' && val !== false);

  // Actions handlers
  const handleEditStock = (product) => {
    setTargetProduct(product);
    stockModal.onOpen();
  };

  const handleUpdateStock = (productId, newStock) => {
    try {
      setProducts(prev => prev.map(p => {
        if (p.id === productId) {
          const status = newStock === 0 ? ProductStatusEnum.OUT_OF_STOCK : p.status;
          return { ...p, stockQuantity: newStock, status };
        }
        return p;
      }));
      addToast(`Stock updated to ${newStock} units`, 'success');
    } catch (e) {
      addToast('Something went wrong — please try again', 'error');
    }
  };

  const handleToggleStatusClick = (product) => {
    setTargetProduct(product);
    toggleStatusDialog.onOpen();
  };

  const handleToggleStatusConfirm = () => {
    if (!targetProduct) return;
    try {
      const nextStatus = targetProduct.status === ProductStatusEnum.ACTIVE 
        ? ProductStatusEnum.INACTIVE 
        : ProductStatusEnum.ACTIVE;

      setProducts(prev => prev.map(p => {
        if (p.id === targetProduct.id) {
          return { ...p, status: nextStatus };
        }
        return p;
      }));

      const actionText = nextStatus === ProductStatusEnum.ACTIVE ? 'activated' : 'deactivated';
      addToast(`Product ${actionText}`, 'success');
    } catch (e) {
      addToast('Something went wrong — please try again', 'error');
    }
  };

  const handleDeleteClick = (product) => {
    setTargetProduct(product);
    deleteDialog.onOpen();
  };

  const handleDeleteConfirm = () => {
    if (!targetProduct) return;
    try {
      // Soft delete: remove from client state list for demonstration
      setProducts(prev => prev.filter(p => p.id !== targetProduct.id));
      addToast('Product deleted successfully', 'success');
      clearSelection();
    } catch (e) {
      addToast('Something went wrong — please try again', 'error');
    }
  };

  // Bulk status updates
  const handleBulkStatus = (status) => {
    try {
      setProducts(prev => prev.map(p => {
        if (selectedKeys.includes(p.id)) {
          return { ...p, status };
        }
        return p;
      }));
      const actionText = status === ProductStatusEnum.ACTIVE ? 'activated' : 'deactivated';
      addToast(`Bulk updated status: ${selectedKeys.length} products ${actionText}`, 'success');
      clearSelection();
    } catch (e) {
      addToast('Something went wrong — please try again', 'error');
    }
  };

  return (
    <div className="space-y-6 max-w-none">
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-admin-text-secondary uppercase tracking-wider">
            <span>Admin</span>
            <span>/</span>
            <span className="text-admin-text-primary">Products</span>
          </div>
          <h1 className="text-2xl font-bold text-admin-text-primary tracking-tight mt-1">Products</h1>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/products/import"
            className="inline-flex items-center justify-center rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-brand border border-admin-border bg-admin-surface hover:bg-admin-bg h-10 px-4 gap-2 text-admin-text-secondary"
          >
            <Upload className="h-4 w-4" />
            Bulk Import
          </Link>
          <Link
            to="/products/create"
            className="inline-flex items-center justify-center rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-brand bg-admin-brand hover:bg-admin-brand/90 text-white h-10 px-4 gap-2 shadow"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </Link>
        </div>
      </div>

      {/* FILTER BAR */}
      <FilterBar
        activeFilters={filters}
        filterLabels={filterLabels}
        onClearFilter={handleClearFilter}
        onClearAll={handleClearAllFilters}
      >
        {/* Search */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-admin-text-secondary uppercase tracking-wider mb-1">Search</label>
          <SearchInput
            value={filters.search}
            onChange={(val) => handleFilterChange('search', val)}
            placeholder="Search by name, SKU..."
          />
        </div>

        {/* Category Select */}
        <div>
          <label className="block text-xs font-semibold text-admin-text-secondary uppercase tracking-wider mb-1">Category</label>
          <select
            value={filters.categorySlug}
            onChange={(e) => handleFilterChange('categorySlug', e.target.value)}
            className="block w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2 text-sm focus:border-admin-brand focus:outline-none focus:ring-1 focus:ring-admin-brand text-admin-text-primary font-medium"
          >
            <option value="">All Categories</option>
            {mockCategories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Status Select */}
        <div>
          <label className="block text-xs font-semibold text-admin-text-secondary uppercase tracking-wider mb-1">Status</label>
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="block w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2 text-sm focus:border-admin-brand focus:outline-none focus:ring-1 focus:ring-admin-brand text-admin-text-primary font-medium"
          >
            <option value="">All Statuses</option>
            <option value={ProductStatusEnum.DRAFT}>Draft</option>
            <option value={ProductStatusEnum.ACTIVE}>Active</option>
            <option value={ProductStatusEnum.INACTIVE}>Inactive</option>
            <option value={ProductStatusEnum.OUT_OF_STOCK}>Out of Stock</option>
          </select>
        </div>

        {/* Price Range — Min & Max on the same row */}
        <div>
          <label className="block text-xs font-semibold text-admin-text-secondary uppercase tracking-wider mb-1">Price Range</label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={filters.minPrice}
              onChange={(e) => handleFilterChange('minPrice', e.target.value)}
              placeholder="Min"
              className="block w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2 text-sm focus:border-admin-brand focus:outline-none focus:ring-1 focus:ring-admin-brand text-admin-text-primary font-medium"
            />
            <span className="text-admin-text-disabled text-sm font-semibold flex-shrink-0">—</span>
            <input
              type="number"
              value={filters.maxPrice}
              onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
              placeholder="Max"
              className="block w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2 text-sm focus:border-admin-brand focus:outline-none focus:ring-1 focus:ring-admin-brand text-admin-text-primary font-medium"
            />
          </div>
        </div>
      </FilterBar>

      {/* BULK ACTIONS BAR */}
      {selectedKeys.length > 0 && (
        <div className="flex items-center justify-between rounded-lg bg-admin-brand-light border border-admin-brand/20 px-6 py-3 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-admin-brand">
              {selectedKeys.length} product(s) selected
            </span>
            <button
              onClick={clearSelection}
              className="text-xs text-admin-brand hover:text-admin-brand/80 underline font-semibold"
            >
              Clear selection
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleBulkStatus(ProductStatusEnum.ACTIVE)}
              className="inline-flex items-center justify-center rounded-lg text-xs font-bold bg-admin-surface border border-admin-brand/35 hover:bg-admin-bg text-admin-brand h-8 px-3 transition-colors"
            >
              Activate
            </button>
            <button
              onClick={() => handleBulkStatus(ProductStatusEnum.INACTIVE)}
              className="inline-flex items-center justify-center rounded-lg text-xs font-bold bg-admin-surface border border-admin-brand/35 hover:bg-admin-bg text-admin-brand h-8 px-3 transition-colors"
            >
              Deactivate
            </button>
          </div>
        </div>
      )}

      {/* TABLE SECTION */}
      <div className="shadow-sm rounded-lg overflow-hidden border border-admin-border bg-admin-surface">
        {filteredProducts.length > 0 || isLoading ? (
          <>
            <ProductTable
              products={paginatedProducts}
              isLoading={isLoading}
              selectedKeys={selectedKeys}
              isSelected={isSelected}
              allSelected={allSelected}
              someSelected={someSelected}
              onSelectRow={handleSelectRow}
              onSelectAll={handleSelectAll}
              sortConfig={sortConfig}
              onSort={handleSort}
              onUpdateStock={handleEditStock}
              onToggleStatus={handleToggleStatusClick}
              onDelete={handleDeleteClick}
            />
            {!isLoading && (
              <Pagination
                page={page}
                pageSize={pageSize}
                totalElements={filteredProducts.length}
                onPageChange={setPage}
                onPageSizeChange={setPageSize}
              />
            )}
          </>
        ) : (
          /* EMPTY STATE */
          <div className="flex flex-col items-center justify-center text-center p-12 bg-admin-surface">
            <div className="rounded-full bg-admin-bg p-4 mb-4">
              <AlertCircle className="h-8 w-8 text-admin-text-disabled" />
            </div>
            {isFiltered ? (
              <>
                <h3 className="text-lg font-semibold text-admin-text-primary">No products match your filters</h3>
                <p className="text-sm text-admin-text-secondary mt-1 max-w-sm">
                  Try adjusting or clearing your search, status, category, or price range filters to find what you are looking for.
                </p>
                <button
                  onClick={handleClearAllFilters}
                  className="inline-flex items-center justify-center rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-brand bg-admin-brand hover:bg-admin-brand/90 text-white h-10 px-4 mt-4 shadow"
                >
                  Clear Filters
                </button>
              </>
            ) : (
              <>
                <h3 className="text-lg font-semibold text-admin-text-primary">No products found</h3>
                <p className="text-sm text-admin-text-secondary mt-1 max-w-sm">
                  Get started by importing inventory details or adding your very first custom gemstone or item.
                </p>
                <Link
                  to="/products/create"
                  className="inline-flex items-center justify-center rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-brand bg-admin-brand hover:bg-admin-brand/90 text-white h-10 px-4 mt-4 gap-2 shadow"
                >
                  <Plus className="h-4 w-4" />
                  Add Product
                </Link>
              </>
            )}
          </div>
        )}
      </div>

      {/* DIALOGS & MODALS */}
      <ConfirmDialog
        isOpen={deleteDialog.isOpen}
        onClose={deleteDialog.onClose}
        onConfirm={handleDeleteConfirm}
        title="Delete Product"
        message={`Are you sure you want to delete ${targetProduct?.name}? This action will soft-delete the item, making it unavailable across active storefront categories.`}
        confirmText="Delete"
        cancelText="Cancel"
      />

      <ConfirmDialog
        isOpen={toggleStatusDialog.isOpen}
        onClose={toggleStatusDialog.onClose}
        onConfirm={handleToggleStatusConfirm}
        title="Toggle Status"
        message={`Are you sure you want to change the status of ${targetProduct?.name} from ${targetProduct?.status} to ${targetProduct?.status === ProductStatusEnum.ACTIVE ? ProductStatusEnum.INACTIVE : ProductStatusEnum.ACTIVE}?`}
        confirmText="Toggle"
        cancelText="Cancel"
        variant="primary"
      />

      <StockUpdateModal
        isOpen={stockModal.isOpen}
        onClose={stockModal.onClose}
        product={targetProduct}
        onUpdate={handleUpdateStock}
      />
    </div>
  );
}
