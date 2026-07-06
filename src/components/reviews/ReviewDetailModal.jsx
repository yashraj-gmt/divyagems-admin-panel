import { 
  X, 
  Check, 
  Trash2, 
  Star, 
  CheckCircle2, 
  ThumbsUp, 
  User, 
  Calendar 
} from 'lucide-react';
import { cn } from '../../utils/classNames';

export default function ReviewDetailModal({
  isOpen,
  onClose,
  review,
  onApprove,
  onDelete
}) {
  if (!isOpen || !review) return null;

  // Star Rating icons rendering
  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star 
            key={star} 
            className={cn(
              "h-4 w-4",
              star <= rating 
                ? "text-yellow-450 fill-yellow-450" 
                : "text-gray-250"
            )}
          />
        ))}
      </div>
    );
  };

  const handleApproveClick = () => {
    onApprove(review);
    onClose();
  };

  const handleDeleteClick = () => {
    onDelete(review);
    // Keep open so confirmation dialog can be seen, but wait, the delete trigger in the list is wired to open a ConfirmDialog.
    // If the admin clicks delete inside this modal, it will close the modal and open the deletion ConfirmDialog!
    // That is perfectly fine and standard UX.
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity" 
        onClick={onClose} 
      />

      {/* Modal Card container */}
      <div className="relative bg-white rounded-2xl shadow-xl border border-admin-border max-w-lg w-full overflow-hidden transform transition-all z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-admin-border bg-gray-50/70">
          <div>
            <h3 className="text-base font-bold text-admin-text-primary">
              Review details
            </h3>
            <p className="text-xxs font-mono text-admin-text-disabled mt-0.5 uppercase tracking-wide">
              {review.id}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-admin-text-secondary hover:text-admin-text-primary p-1 rounded-lg hover:bg-admin-bg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-5">
          {/* Product and rating header */}
          <div className="flex justify-between items-start gap-4">
            <div>
              <span className="block text-xxs font-semibold text-admin-text-disabled uppercase">Reviewed product</span>
              <span className="text-sm font-bold text-admin-text-primary mt-0.5 block">{review.productName}</span>
              <span className="text-xxs font-mono text-admin-text-disabled block mt-0.5">{review.productId}</span>
            </div>
            
            <div className="text-right">
              <span className="block text-xxs font-semibold text-admin-text-disabled uppercase mb-1">Rating</span>
              {renderStars(review.rating)}
            </div>
          </div>

          {/* Title & Full Text */}
          <div className="p-4 bg-gray-50 rounded-xl border border-admin-border/55 space-y-2">
            <h4 className="font-bold text-admin-text-primary text-base">
              "{review.title}"
            </h4>
            <p className="text-sm text-admin-text-secondary leading-relaxed whitespace-pre-line font-medium">
              {review.body}
            </p>
          </div>

          {/* Submission and User Attributes */}
          <div className="grid grid-cols-2 gap-4 pt-1">
            {/* User */}
            <div className="flex gap-2 items-center">
              <div className="h-8 w-8 rounded-full bg-admin-brand-light text-admin-brand flex items-center justify-center flex-shrink-0">
                <User className="h-4 w-4" />
              </div>
              <div>
                <span className="block text-xxs font-semibold text-admin-text-disabled uppercase">Reviewer</span>
                <span className="text-xs font-bold text-admin-text-primary">{review.userName}</span>
              </div>
            </div>

            {/* Submitted Date */}
            <div className="flex gap-2 items-center">
              <div className="h-8 w-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center flex-shrink-0">
                <Calendar className="h-4 w-4" />
              </div>
              <div>
                <span className="block text-xxs font-semibold text-admin-text-disabled uppercase">Submitted On</span>
                <span className="text-xs font-semibold text-admin-text-secondary">{new Date(review.createdAt).toLocaleDateString()}</span>
              </div>
            </div>

            {/* Verified badge */}
            <div>
              <span className="block text-xxs font-semibold text-admin-text-disabled uppercase mb-1">Purchase Type</span>
              {review.isVerifiedPurchase ? (
                <span className="inline-flex items-center gap-1 text-xxs text-admin-success font-bold bg-admin-success-bg border border-admin-success/15 px-2 py-0.5 rounded-full">
                  <CheckCircle2 className="h-3 w-3" />
                  Verified Purchase
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xxs text-admin-text-secondary font-medium bg-gray-50 border border-gray-250/30 px-2 py-0.5 rounded-full">
                  Unverified Review
                </span>
              )}
            </div>

            {/* Helpful counts */}
            <div>
              <span className="block text-xxs font-semibold text-admin-text-disabled uppercase mb-1">Helpful rating</span>
              <div className="flex items-center gap-1 text-xs text-admin-text-primary font-bold font-mono">
                <ThumbsUp className="h-3.5 w-3.5 text-admin-text-disabled" />
                <span>{review.helpfulCount} customers marked helpful</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-admin-border bg-gray-50/70">
          {/* Delete Action button */}
          <button
            type="button"
            onClick={handleDeleteClick}
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-admin-danger/35 hover:bg-admin-danger-bg text-admin-danger rounded-lg text-sm font-semibold transition-colors cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
            <span>Delete</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-admin-border hover:bg-admin-bg text-admin-text-secondary hover:text-admin-text-primary rounded-lg text-sm font-semibold transition-colors cursor-pointer"
            >
              Close
            </button>
            
            {/* Approve Action button */}
            {!review.isApproved && (
              <button
                type="button"
                onClick={handleApproveClick}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-admin-brand hover:bg-admin-brand/90 text-white rounded-lg text-sm font-semibold shadow transition-all cursor-pointer"
              >
                <Check className="h-4 w-4" />
                <span>Approve Review</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
