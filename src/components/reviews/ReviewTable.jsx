import { 
  Check, 
  Trash2, 
  Star, 
  CheckCircle2, 
  ArrowUp, 
  ArrowDown, 
  ChevronsUpDown
} from 'lucide-react';
import { cn } from '../../utils/classNames';

export default function ReviewTable({
  reviews = [],
  sortBy,
  sortDir,
  onSort,
  onView,
  onApprove,
  onDelete
}) {

  // Truncate review body helper
  const truncateText = (text = '', limit = 80) => {
    if (text.length <= limit) return text;
    return text.substring(0, limit) + '...';
  };

  // Star Rating icons rendering
  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star 
            key={star} 
            className={cn(
              "h-3.5 w-3.5",
              star <= rating 
                ? "text-yellow-450 fill-yellow-450" 
                : "text-gray-250"
            )}
          />
        ))}
      </div>
    );
  };

  // Format submitted date to relative time + hover exact date
  const formatSubmittedDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    let relative = '';
    if (minutes < 60) {
      relative = minutes <= 1 ? 'Just now' : `${minutes} mins ago`;
    } else if (hours < 24) {
      relative = `${hours} hours ago`;
    } else if (days === 1) {
      relative = 'Yesterday';
    } else {
      relative = `${days} days ago`;
    }

    return (
      <span 
        title={date.toLocaleString()} 
        className="cursor-help border-b border-dotted border-admin-text-disabled text-xs text-admin-text-secondary"
      >
        {relative}
      </span>
    );
  };

  // Clickable Header Helper
  const SortableHeader = ({ label, field }) => {
    const isActive = sortBy === field;
    return (
      <th 
        onClick={() => onSort(field)}
        className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider cursor-pointer hover:text-admin-text-primary select-none transition-colors"
      >
        <div className="flex items-center gap-1.5">
          <span>{label}</span>
          <span className="flex-shrink-0">
            {isActive ? (
              sortDir === 'asc' ? (
                <ArrowUp className="h-3 w-3 text-admin-brand" />
              ) : (
                <ArrowDown className="h-3 w-3 text-admin-brand" />
              )
            ) : (
              <ChevronsUpDown className="h-3 w-3 text-admin-text-disabled" />
            )}
          </span>
        </div>
      </th>
    );
  };

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-admin-border bg-admin-surface shadow-sm">
      <table className="min-w-full divide-y divide-admin-border table-auto">
        <thead className="bg-admin-bg/50">
          <tr>
            <SortableHeader label="Product Context" field="productName" />
            <SortableHeader label="Rating" field="rating" />
            <th className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider max-w-xs">
              Review Content
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider">
              Reviewer
            </th>
            <th className="px-6 py-3 text-center text-xs font-semibold text-admin-text-secondary uppercase tracking-wider">
              Verified
            </th>
            <th className="px-6 py-3 text-center text-xs font-semibold text-admin-text-secondary uppercase tracking-wider">
              Helpful
            </th>
            <SortableHeader label="Submitted" field="createdAt" />
            <th className="px-6 py-3 text-center text-xs font-semibold text-admin-text-secondary uppercase tracking-wider w-24">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-admin-border bg-white">
          {reviews.map((review) => (
            <tr key={review.id} className="hover:bg-admin-bg/30 transition-colors">
              
              {/* Product */}
              <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-admin-text-primary">
                {review.productName}
                <div className="text-xxs text-admin-text-disabled mt-0.5 font-mono">
                  {review.productId}
                </div>
              </td>

              {/* Rating */}
              <td className="px-6 py-4 whitespace-nowrap">
                {renderStars(review.rating)}
              </td>

              {/* Title & Body */}
              <td className="px-6 py-4 text-sm max-w-xs">
                <div 
                  className="font-bold text-admin-text-primary hover:text-admin-brand cursor-pointer truncate"
                  onClick={() => onView(review)}
                >
                  {review.title}
                </div>
                <div className="text-admin-text-secondary mt-1 break-words">
                  {truncateText(review.body)}
                  {review.body.length > 80 && (
                    <button
                      type="button"
                      onClick={() => onView(review)}
                      className="text-admin-brand hover:underline font-semibold ml-1 focus:outline-none cursor-pointer"
                    >
                      Read more
                    </button>
                  )}
                </div>
              </td>

              {/* Reviewer */}
              <td className="px-6 py-4 whitespace-nowrap text-sm text-admin-text-primary font-semibold">
                {review.userName}
              </td>

              {/* Verified Badge */}
              <td className="px-6 py-4 whitespace-nowrap text-center">
                <div className="inline-flex items-center justify-center">
                  {review.isVerifiedPurchase ? (
                    <span className="inline-flex items-center gap-1 text-xxs text-admin-success font-bold bg-admin-success-bg border border-admin-success/15 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="h-3 w-3" />
                      Verified
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xxs text-admin-text-secondary font-medium bg-gray-50 border border-gray-250/30 px-2 py-0.5 rounded-full">
                      Unverified
                    </span>
                  )}
                </div>
              </td>

              {/* Helpful Count */}
              <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-bold font-mono text-admin-text-secondary">
                {review.helpfulCount}
              </td>

              {/* Submitted date */}
              <td className="px-6 py-4 whitespace-nowrap">
                {formatSubmittedDate(review.createdAt)}
              </td>

              {/* Actions */}
              <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                <div className="inline-flex items-center justify-center gap-2 border-l border-admin-border pl-3">
                  
                  {/* Approve Action */}
                  <button
                    type="button"
                    onClick={() => onApprove(review)}
                    disabled={review.isApproved}
                    title={review.isApproved ? 'Approved' : 'Approve Review'}
                    className={cn(
                      "p-1.5 rounded-lg transition-colors focus:outline-none cursor-pointer",
                      review.isApproved
                        ? "text-admin-text-disabled cursor-not-allowed opacity-45"
                        : "text-admin-success hover:bg-admin-success-bg"
                    )}
                  >
                    <Check className="h-4.5 w-4.5" />
                  </button>

                  {/* Delete Action */}
                  <button
                    type="button"
                    onClick={() => onDelete(review)}
                    title="Delete Review"
                    className="p-1.5 rounded-lg text-admin-text-secondary hover:text-admin-danger hover:bg-admin-danger-bg transition-colors focus:outline-none cursor-pointer"
                  >
                    <Trash2 className="h-4.5 w-4.5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
