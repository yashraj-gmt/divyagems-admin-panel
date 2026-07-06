import React from 'react';
import { 
  GripVertical, 
  Edit, 
  Trash2, 
  Folder
} from 'lucide-react';
import Badge from '../common/Badge';
import { cn } from '../../utils/classNames';

export default function CategoryTree({
  treeData: categories, // Keep treeData prop name for compatibility, mapped to categories list
  onEdit,
  onDelete,
  onToggleStatus
}) {
  
  const renderRow = (category) => {
    return (
      <div 
        key={category.id} 
        className={cn(
          "flex items-center gap-3 py-3 px-4 bg-white border border-admin-border rounded-xl shadow-sm hover:shadow-md hover:border-admin-brand/20 transition-all group",
          !category.isActive && "bg-gray-50/80 border-dashed"
        )}
      >
        {/* Drag Handle */}
        <div className="flex items-center flex-shrink-0">
          <GripVertical className="h-4 w-4 text-admin-text-disabled cursor-grab active:cursor-grabbing hover:text-admin-text-secondary" />
        </div>

        {/* Image Thumbnail */}
        <div className="h-10 w-10 rounded-lg overflow-hidden border border-admin-border bg-admin-bg flex-shrink-0 flex items-center justify-center">
          {category.imageUrl ? (
            <img 
              src={category.imageUrl} 
              alt={category.name} 
              className="h-full w-full object-cover"
            />
          ) : (
            <Folder className="h-5 w-5 text-admin-text-disabled" />
          )}
        </div>

        {/* Name & Slug */}
        <div className="min-w-0 flex-1 sm:flex sm:items-center sm:gap-3">
          <div className="truncate">
            <span className={cn(
              "font-semibold text-admin-text-primary text-sm",
              !category.isActive && "text-admin-text-secondary font-medium"
            )}>
              {category.name}
            </span>
          </div>
          <div className="flex-shrink-0 mt-0.5 sm:mt-0">
            <code className="font-mono text-xs text-admin-text-disabled bg-admin-bg px-1.5 py-0.5 rounded border border-admin-border/50">
              {category.slug}
            </code>
          </div>
        </div>

        {/* displayOrder, product count, status, and actions */}
        <div className="flex items-center gap-3 ml-auto flex-shrink-0">
          {/* Display Order */}
          <span className="text-xs text-admin-text-secondary font-mono bg-admin-bg py-0.5 px-2 rounded-full border border-admin-border/60">
            Order: {category.displayOrder}
          </span>

          {/* Product Count Badge */}
          <Badge className="bg-admin-info-bg text-admin-info">
            {category.productsCount} {category.productsCount === 1 ? 'product' : 'products'}
          </Badge>

          {/* IsActive Status Badge */}
          <Badge 
            onClick={() => onToggleStatus(category.id)}
            className={cn(
              "cursor-pointer select-none",
              category.isActive 
                ? "bg-admin-success-bg text-admin-success border-admin-success/10 hover:bg-admin-success-bg/85" 
                : "bg-admin-danger-bg text-admin-danger border-admin-danger/10 hover:bg-admin-danger-bg/85"
            )}
          >
            {category.isActive ? 'Active' : 'Inactive'}
          </Badge>

          {/* Row Actions */}
          <div className="flex items-center gap-1 border-l border-admin-border pl-3 ml-1">
            {/* Edit */}
            <button
              type="button"
              onClick={() => onEdit(category)}
              title="Edit Category"
              className="p-1.5 rounded-lg hover:bg-admin-bg text-admin-text-secondary hover:text-admin-text-primary transition-colors focus:outline-none cursor-pointer"
            >
              <Edit className="h-4 w-4" />
            </button>

            {/* Delete */}
            <button
              type="button"
              onClick={() => onDelete(category)}
              title="Delete Category"
              className="p-1.5 rounded-lg hover:bg-admin-danger-bg text-admin-text-secondary hover:text-admin-danger transition-colors focus:outline-none cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (!categories || categories.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border border-admin-border/60 shadow-sm">
        <Folder className="h-10 w-10 text-admin-text-disabled mx-auto mb-3" />
        <h3 className="text-sm font-semibold text-admin-text-primary">No categories found</h3>
        <p className="text-xs text-admin-text-secondary mt-1">Try adjusting your search terms or add a new category.</p>
      </div>
    );
  }

  // Sort by display order
  const sortedCategories = [...categories].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  return (
    <div className="space-y-3">
      {sortedCategories.map(renderRow)}
    </div>
  );
}
