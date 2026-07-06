import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Download, X, ShoppingBag, Calendar } from 'lucide-react';
import SearchInput from '../../components/common/SearchInput';
import OrderTable from '../../components/orders/OrderTable';
import Pagination from '../../components/common/Pagination';
import useToast from '../../hooks/useToast';
import { orderService } from '../../services/orderService';
import { OrderStatusDetails } from '../../constants/orderStatus';
import { cn } from '../../utils/classNames';

export default function OrderList() {
  const { addToast } = useToast();
  const [orders, setOrders] = useState([]);
  const [totalElements, setTotalElements] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isExporting, setIsExporting] = useState(false);

  // Pagination State
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Sorting State
  const [sortBy, setSortBy] = useState('placedOn');
  const [sortDir, setSortDir] = useState('desc');

  // Filtering States
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  // Check if any filter is active
  const hasActiveFilters = useMemo(() => {
    return !!(search || status || paymentStatus || paymentMethod || fromDate || toDate);
  }, [search, status, paymentStatus, paymentMethod, fromDate, toDate]);

  // Load orders from service
  const fetchOrders = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await orderService.getAll({
        page,
        limit: pageSize,
        sortBy,
        sortDir,
        search,
        status,
        paymentStatus,
        paymentMethod,
        fromDate,
        toDate
      });
      setOrders(data.items);
      setTotalElements(data.totalItems);
    } catch {
      addToast('Failed to load orders data', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [page, pageSize, sortBy, sortDir, search, status, paymentStatus, paymentMethod, fromDate, toDate, addToast]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // Reset page when filters change
  const handleFilterChange = useCallback((setter, value) => {
    setter(value);
    setPage(1);
  }, []);

  // Clear all filters
  const handleClearFilters = () => {
    setSearch('');
    setStatus('');
    setPaymentStatus('');
    setPaymentMethod('');
    setFromDate('');
    setToDate('');
    setPage(1);
    addToast('Filters cleared', 'success');
  };

  // Sort Trigger
  const handleSort = (field) => {
    if (sortBy === field) {
      setSortDir(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortDir('desc');
    }
    setPage(1);
  };

  // CSV Export Trigger
  const handleExportCSV = async () => {
    setIsExporting(true);
    try {
      await orderService.exportCsv({
        search,
        status,
        paymentStatus,
        paymentMethod,
        fromDate,
        toDate,
        sortBy,
        sortDir
      });
      addToast('CSV export downloaded successfully', 'success');
    } catch {
      addToast('CSV export failed', 'error');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-none p-1.5 sm:p-6 pb-12">
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-admin-text-primary tracking-tight">Orders</h1>
          <p className="text-sm text-admin-text-secondary mt-1">
            Manage and export orders placed by your store customers.
          </p>
        </div>
        <button
          onClick={handleExportCSV}
          disabled={isExporting}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-admin-border bg-white hover:bg-admin-bg text-admin-text-secondary hover:text-admin-text-primary font-semibold text-sm px-4 py-2.5 shadow-sm transition-all cursor-pointer disabled:opacity-55"
        >
          <Download className={cn("h-4.5 w-4.5", isExporting && "animate-bounce")} />
          <span>{isExporting ? 'Exporting...' : 'Export CSV'}</span>
        </button>
      </div>

      {/* FILTER BAR SECTION */}
      <div className="bg-white p-5 rounded-xl border border-admin-border shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search Input */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-admin-text-secondary uppercase mb-1.5">
              Search Orders
            </label>
            <SearchInput
              value={search}
              onChange={(val) => handleFilterChange(setSearch, val)}
              placeholder="Search by Order ID or email..."
            />
          </div>

          {/* Status Select */}
          <div>
            <label className="block text-xs font-semibold text-admin-text-secondary uppercase mb-1.5">
              Order Status
            </label>
            <select
              value={status}
              onChange={(e) => handleFilterChange(setStatus, e.target.value)}
              className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">All Statuses</option>
              {Object.entries(OrderStatusDetails).map(([key, details]) => (
                <option key={key} value={key}>
                  {details.label}
                </option>
              ))}
            </select>
          </div>

          {/* Payment Status Select */}
          <div>
            <label className="block text-xs font-semibold text-admin-text-secondary uppercase mb-1.5">
              Payment Status
            </label>
            <select
              value={paymentStatus}
              onChange={(e) => handleFilterChange(setPaymentStatus, e.target.value)}
              className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">All Payment Statuses</option>
              <option value="PAID">Paid</option>
              <option value="PENDING">Pending</option>
              <option value="FAILED">Failed</option>
              <option value="REFUNDED">Refunded</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-admin-border/60">
          {/* Payment Method Select */}
          <div>
            <label className="block text-xs font-semibold text-admin-text-secondary uppercase mb-1.5">
              Payment Method
            </label>
            <select
              value={paymentMethod}
              onChange={(e) => handleFilterChange(setPaymentMethod, e.target.value)}
              className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">All Methods</option>
              <option value="ONLINE">ONLINE</option>
              <option value="COD">COD (Cash on Delivery)</option>
            </select>
          </div>

          {/* Date Picker - From */}
          <div>
            <label className="block text-xs font-semibold text-admin-text-secondary uppercase mb-1.5">
              From Date
            </label>
            <div className="relative">
              <input
                type="date"
                value={fromDate}
                onChange={(e) => handleFilterChange(setFromDate, e.target.value)}
                className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Date Picker - To */}
          <div>
            <label className="block text-xs font-semibold text-admin-text-secondary uppercase mb-1.5">
              To Date
            </label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => handleFilterChange(setToDate, e.target.value)}
              className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Clear Filters Toolbar */}
        <div className="flex items-center justify-between pt-2">
          <div className="text-xs text-admin-text-secondary">
            {hasActiveFilters ? (
              <span>Active filters applied.</span>
            ) : (
              <span>Showing all orders.</span>
            )}
          </div>
          {hasActiveFilters && (
            <button
              onClick={handleClearFilters}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-admin-border bg-white text-admin-text-secondary hover:text-admin-text-primary text-xs font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* TABLE & PAGINATION CONTAINER */}
      {isLoading ? (
        <div className="space-y-3">
          <div className="animate-pulse bg-white border border-admin-border rounded-xl p-6 flex justify-between items-center shadow-sm">
            <div className="space-y-3 w-1/3">
              <div className="h-4 bg-gray-200 rounded w-3/4" />
              <div className="h-3 bg-gray-150 rounded w-1/2" />
            </div>
            <div className="h-8 bg-gray-200 rounded w-24" />
          </div>
          <div className="animate-pulse bg-white border border-admin-border rounded-xl p-6 flex justify-between items-center shadow-sm">
            <div className="space-y-3 w-1/3">
              <div className="h-4 bg-gray-200 rounded w-3/4" />
              <div className="h-3 bg-gray-150 rounded w-1/2" />
            </div>
            <div className="h-8 bg-gray-200 rounded w-24" />
          </div>
        </div>
      ) : orders.length > 0 ? (
        <div className="space-y-4">
          <OrderTable
            orders={orders}
            sortBy={sortBy}
            sortDir={sortDir}
            onSort={handleSort}
          />
          <Pagination
            page={page}
            pageSize={pageSize}
            totalElements={totalElements}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
          />
        </div>
      ) : (
        /* EMPTY STATE DESIGN */
        <div className="text-center py-16 bg-white rounded-xl border border-admin-border shadow-sm max-w-none flex flex-col items-center">
          <div className="rounded-full bg-admin-brand-light p-4 text-admin-brand mb-4">
            {hasActiveFilters ? (
              <Calendar className="h-8 w-8" />
            ) : (
              <ShoppingBag className="h-8 w-8" />
            )}
          </div>
          <h3 className="text-lg font-bold text-admin-text-primary">
            {hasActiveFilters ? 'No orders match your filters' : 'No orders yet'}
          </h3>
          <p className="text-sm text-admin-text-secondary max-w-sm mt-1 mb-6">
            {hasActiveFilters 
              ? 'Try adjusting your search keywords, status criteria, or modifying the selected date range.'
              : 'Orders placed by your store customers will be listed here.'
            }
          </p>
          {hasActiveFilters && (
            <button
              onClick={handleClearFilters}
              className="inline-flex items-center gap-2 rounded-lg bg-admin-brand hover:bg-admin-brand/90 text-white font-semibold text-sm px-5 py-2.5 shadow cursor-pointer"
            >
              Clear Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
