import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, RefreshCw } from 'lucide-react';
import SearchInput from '../../components/common/SearchInput';
import CategoryTree from '../../components/categories/CategoryTree';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import useToast from '../../hooks/useToast';
import { categoryService } from '../../services/categoryService';
import { cn } from '../../utils/classNames';

export default function CategoryList() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Deletion States
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);

  // Fetch Categories
  const fetchCategories = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await categoryService.getAll();
      setCategories(data);
    } catch {
      addToast('Failed to load categories', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // Filter Categories matching Search Query
  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return categories;
    const query = searchQuery.trim().toLowerCase();
    return categories.filter(cat => cat.name.toLowerCase().includes(query));
  }, [categories, searchQuery]);

  // CRUD Trigger Operations
  const handleAddCategoryClick = () => {
    navigate('/categories/create');
  };

  const handleEditClick = (category) => {
    navigate(`/categories/${category.id}/edit`);
  };

  const handleDeleteClick = (category) => {
    setCategoryToDelete(category);
    setIsDeleteOpen(true);
    
    // Check if deletion is blocked (category has products)
    if (category.productsCount > 0) {
      addToast('Cannot delete — category has associated products', 'error');
    }
  };

  const handleToggleStatus = async (id) => {
    try {
      const updated = await categoryService.toggleStatus(id);
      addToast(updated.isActive ? 'Category activated' : 'Category deactivated', 'success');
      await fetchCategories();
    } catch (err) {
      addToast(err.message || 'Failed to toggle status', 'error');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!categoryToDelete) return;
    try {
      await categoryService.delete(categoryToDelete.id);
      addToast('Category deleted successfully', 'success');
      await fetchCategories();
    } catch (err) {
      addToast(err.message || 'Deletion failed', 'error');
    }
  };

  // Calculate Blocking Info for Delete Confirmation Dialog
  const isDeleteBlocked = useMemo(() => {
    if (!categoryToDelete) return false;
    return categoryToDelete.productsCount > 0;
  }, [categoryToDelete]);

  const blockDeleteMessage = useMemo(() => {
    if (!categoryToDelete) return '';
    const productsCount = categoryToDelete.productsCount || 0;
    return `This category has ${productsCount} products and cannot be deleted. Reassign or remove them first.`;
  }, [categoryToDelete]);

  return (
    <div className="space-y-6 max-w-none p-1.5 sm:p-6 pb-12">
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-admin-text-primary tracking-tight">Categories</h1>
          <p className="text-sm text-admin-text-secondary mt-1">
            Manage your store's categories.
          </p>
        </div>
        <button
          onClick={handleAddCategoryClick}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-admin-brand hover:bg-admin-brand/90 text-white font-semibold text-sm px-4 py-2.5 shadow transition-all cursor-pointer"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>Add Category</span>
        </button>
      </div>

      {/* FILTER BAR SECTION */}
      <div className="flex gap-4 items-center bg-white p-4 rounded-xl border border-admin-border shadow-sm">
        <div className="flex-1 max-w-md">
          <SearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search categories by name..."
          />
        </div>
        <button
          type="button"
          onClick={fetchCategories}
          className="p-2 rounded-lg border border-admin-border hover:bg-admin-bg text-admin-text-secondary hover:text-admin-text-primary transition-colors cursor-pointer"
          title="Reload categories"
        >
          <RefreshCw className={cn("h-4 w-4", isLoading && "animate-spin")} />
        </button>
      </div>

      {/* CATEGORIES LIST */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div 
              key={i} 
              className="animate-pulse bg-white border border-admin-border rounded-xl p-5 flex justify-between items-center shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-gray-200 rounded-lg" />
                <div className="space-y-2">
                  <div className="h-4 w-36 bg-gray-250 rounded" />
                  <div className="h-3 w-24 bg-gray-200 rounded" />
                </div>
              </div>
              <div className="flex gap-2">
                <div className="h-8 w-16 bg-gray-250 rounded-lg" />
                <div className="h-8 w-12 bg-gray-200 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CategoryTree
          treeData={filteredCategories}
          onEdit={handleEditClick}
          onDelete={handleDeleteClick}
          onToggleStatus={handleToggleStatus}
        />
      )}

      {/* DELETE CONFIRMATION DIALOG */}
      <ConfirmDialog
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setCategoryToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        title={categoryToDelete ? `Delete ${categoryToDelete.name}?` : 'Delete Category?'}
        message="Are you sure you want to delete this category? This action cannot be undone."
        confirmText="Delete"
        variant="danger"
        isBlocked={isDeleteBlocked}
        blockedMessage={blockDeleteMessage}
      />
    </div>
  );
}
