import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { RefreshCw, X, MessageSquare, CheckCircle2 } from 'lucide-react';
import SearchInput from '../../components/common/SearchInput';
import ReviewTable from '../../components/reviews/ReviewTable';
import ReviewDetailModal from '../../components/reviews/ReviewDetailModal';
import Pagination from '../../components/common/Pagination';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import useToast from '../../hooks/useToast';
import { reviewService } from '../../services/reviewService';
import { cn } from '../../utils/classNames';

export default function ReviewList() {
  const { addToast } = useToast();
  const [reviews, setReviews] = useState([]);
  const [totalElements, setTotalElements] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Tab State: 'pending' (default), 'approved', 'all'
  const [activeTab, setActiveTab] = useState('pending');

  // Pagination State
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Sorting State
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortDir, setSortDir] = useState('desc');

  // Search filter
  const [search, setSearch] = useState('');

  // Selected review for preview details modal
  const [selectedReview, setSelectedReview] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Delete Confirm Dialog state
  const [reviewToDelete, setReviewToDelete] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  // Derive isApproved param based on active tab
  const isApprovedParam = useMemo(() => {
    if (activeTab === 'pending') return false;
    if (activeTab === 'approved') return true;
    return undefined;
  }, [activeTab]);

  // Load reviews list + updates pending queue count badge
  const fetchReviews = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await reviewService.getAll({
        page,
        limit: pageSize,
        sortBy,
        sortDir,
        search,
        isApproved: isApprovedParam
      });
      setReviews(data.items);
      setTotalElements(data.totalItems);
      
      // Update badge count
      const count = await reviewService.getPendingCount();
      setPendingCount(count);
    } catch {
      addToast('Failed to load reviews list', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [page, pageSize, sortBy, sortDir, search, isApprovedParam, addToast]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  // Reset page when search changes
  const handleSearchChange = useCallback((val) => {
    setSearch(val);
    setPage(1);
  }, []);

  // Reset page when tab toggled
  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    setPage(1);
  };

  const handleClearFilters = () => {
    setSearch('');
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

  // Click row / "Read more" preview details handler
  const handleViewReview = (review) => {
    setSelectedReview(review);
    setIsDetailOpen(true);
  };

  // Approve action trigger
  const handleApprove = async (review) => {
    try {
      await reviewService.approve(review.id);
      addToast('Review approved', 'success');
      await fetchReviews();
    } catch (err) {
      addToast(err.message || 'Approval failed', 'error');
    }
  };

  // Delete action click
  const handleDeleteClick = (review) => {
    setReviewToDelete(review);
    setIsDeleteOpen(true);
  };

  // Delete Confirm handler
  const handleDeleteConfirm = async () => {
    if (!reviewToDelete) return;
    try {
      await reviewService.delete(reviewToDelete.id);
      addToast('Review deleted', 'success');
      await fetchReviews();
    } catch (err) {
      addToast(err.message || 'Deletion failed', 'error');
    } finally {
      setIsDeleteOpen(false);
      setReviewToDelete(null);
    }
  };

  // Empty state title & description based on active tab
  const emptyStateConfig = useMemo(() => {
    if (activeTab === 'pending') {
      return {
        title: "No reviews pending approval — you're all caught up!",
        desc: "All submitted storefront reviews have been approved or moderated. Great job!",
        icon: CheckCircle2,
        iconBg: 'bg-admin-success-bg text-admin-success',
      };
    }
    if (activeTab === 'approved') {
      return {
        title: "No approved reviews yet",
        desc: "Reviews that have been approved by moderators will appear in this tab.",
        icon: MessageSquare,
        iconBg: 'bg-admin-brand-light text-admin-brand',
      };
    }
    return {
      title: "No reviews yet",
      desc: "All submitted customer crystal reviews will appear here.",
      icon: MessageSquare,
      iconBg: 'bg-gray-100 text-gray-500',
    };
  }, [activeTab]);

  const EmptyIcon = emptyStateConfig.icon;

  return (
    <div className="space-y-6 max-w-none p-1.5 sm:p-6 pb-12">
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-admin-text-primary tracking-tight">Reviews</h1>
          <p className="text-sm text-admin-text-secondary mt-1">
            Moderate customer reviews, track star rating feedback, and manage verified purchase credentials.
          </p>
        </div>
      </div>

      {/* FILTER & TABS TOOLBAR */}
      <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between bg-white p-4 rounded-xl border border-admin-border shadow-sm">
        
        {/* Navigation Tabs */}
        <div className="flex border-b border-admin-border lg:border-none gap-2">
          {/* Pending Approval Tab */}
          <button
            onClick={() => handleTabChange('pending')}
            className={cn(
              "pb-3 lg:pb-0 lg:px-4 lg:py-2.5 text-sm font-bold border-b-2 lg:border lg:rounded-lg transition-all cursor-pointer inline-flex items-center gap-2",
              activeTab === 'pending'
                ? "border-admin-brand text-admin-brand lg:bg-admin-brand-light lg:border-admin-brand/20"
                : "border-transparent text-admin-text-secondary hover:text-admin-text-primary lg:border-admin-border lg:bg-white"
            )}
          >
            <span>Pending Approval</span>
            {pendingCount > 0 && (
              <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full text-xxs font-bold bg-admin-brand text-white">
                {pendingCount}
              </span>
            )}
          </button>

          {/* Approved Tab */}
          <button
            onClick={() => handleTabChange('approved')}
            className={cn(
              "pb-3 lg:pb-0 lg:px-4 lg:py-2.5 text-sm font-bold border-b-2 lg:border lg:rounded-lg transition-all cursor-pointer",
              activeTab === 'approved'
                ? "border-admin-brand text-admin-brand lg:bg-admin-brand-light lg:border-admin-brand/20"
                : "border-transparent text-admin-text-secondary hover:text-admin-text-primary lg:border-admin-border lg:bg-white"
            )}
          >
            Approved
          </button>

          {/* All Tab */}
          <button
            onClick={() => handleTabChange('all')}
            className={cn(
              "pb-3 lg:pb-0 lg:px-4 lg:py-2.5 text-sm font-bold border-b-2 lg:border lg:rounded-lg transition-all cursor-pointer",
              activeTab === 'all'
                ? "border-admin-brand text-admin-brand lg:bg-admin-brand-light lg:border-admin-brand/20"
                : "border-transparent text-admin-text-secondary hover:text-admin-text-primary lg:border-admin-border lg:bg-white"
            )}
          >
            All Reviews
          </button>
        </div>

        {/* Search controls */}
        <div className="flex items-center gap-3 w-full lg:max-w-md">
          <div className="flex-1">
            <SearchInput
              value={search}
              onChange={handleSearchChange}
              placeholder="Search by product or reviewer..."
            />
          </div>

          <button
            type="button"
            onClick={fetchReviews}
            className="p-2 rounded-lg border border-admin-border hover:bg-admin-bg text-admin-text-secondary hover:text-admin-text-primary transition-colors cursor-pointer flex-shrink-0"
            title="Reload reviews"
          >
            <RefreshCw className={cn("h-4 w-4", isLoading && "animate-spin")} />
          </button>

          {search && (
            <button
              onClick={handleClearFilters}
              className="inline-flex items-center gap-1 px-3 py-2 border border-admin-border bg-white text-admin-text-secondary hover:text-admin-text-primary text-sm font-semibold rounded-lg shadow-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <X className="h-4 w-4" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* TABLE SECTION */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div 
              key={i} 
              className="animate-pulse bg-white border border-admin-border rounded-xl p-5 flex justify-between items-center shadow-sm"
            >
              <div className="space-y-3 w-1/3">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-150 rounded w-1/2" />
              </div>
              <div className="h-8 bg-gray-200 rounded w-20" />
            </div>
          ))}
        </div>
      ) : reviews.length > 0 ? (
        <div className="space-y-4">
          <ReviewTable
            reviews={reviews}
            sortBy={sortBy}
            sortDir={sortDir}
            onSort={handleSort}
            onView={handleViewReview}
            onApprove={handleApprove}
            onDelete={handleDeleteClick}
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
        /* EMPTY STATE RENDER */
        <div className="text-center py-16 bg-white rounded-xl border border-admin-border shadow-sm max-w-none flex flex-col items-center">
          <div className={cn("rounded-full p-4 mb-4 ring-8 ring-white", emptyStateConfig.iconBg)}>
            <EmptyIcon className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-bold text-admin-text-primary">
            {search ? 'No reviews match your search' : emptyStateConfig.title}
          </h3>
          <p className="text-sm text-admin-text-secondary max-w-sm mt-1 mb-6">
            {search 
              ? 'Try modifying your search text keywords to find matching reviews.'
              : emptyStateConfig.desc
            }
          </p>
          {search && (
            <button
              onClick={handleClearFilters}
              className="inline-flex items-center gap-2 rounded-lg bg-admin-brand hover:bg-admin-brand/90 text-white font-semibold text-sm px-5 py-2.5 shadow cursor-pointer"
            >
              Clear Search
            </button>
          )}
        </div>
      )}

      {/* REVIEW PREVIEW DETAILS MODAL */}
      <ReviewDetailModal
        isOpen={isDetailOpen}
        onClose={() => {
          setIsDetailOpen(false);
          setSelectedReview(null);
        }}
        review={selectedReview}
        onApprove={handleApprove}
        onDelete={handleDeleteClick}
      />

      {/* DELETE CONFIRMATION DIALOG */}
      <ConfirmDialog
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setReviewToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        title="Delete this review?"
        message="Are you sure you want to delete this review? This action cannot be undone."
        confirmText="Delete"
        variant="danger"
      />
    </div>
  );
}
