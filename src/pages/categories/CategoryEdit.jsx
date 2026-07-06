import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CategoryForm from '../../components/categories/CategoryForm';
import useToast from '../../hooks/useToast';
import { categoryService } from '../../services/categoryService';

export default function CategoryEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [category, setCategory] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const allCategories = await categoryService.getAll();
        const found = allCategories.find(c => c.id === id);
        if (found) {
          setCategory(found);
        } else {
          addToast('Category not found', 'error');
          navigate('/categories');
        }
      } catch {
        addToast('Failed to load category details', 'error');
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, [id, navigate, addToast]);

  const handleSave = async (formData) => {
    try {
      await categoryService.update(id, formData);
      addToast('Category updated successfully', 'success');
      navigate('/categories');
    } catch (err) {
      addToast(err.message || 'Failed to update category', 'error');
    }
  };

  return (
    <div className="space-y-6 p-6 pb-12 max-w-7xl mx-auto">
      {/* Breadcrumbs & Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <span>Admin</span>
          <span>/</span>
          <span>Categories</span>
          <span>/</span>
          <span className="text-gray-900">Edit Category</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight mt-1">Edit Category</h1>
        <p className="text-sm text-gray-500 mt-1">Modify title, description, slug or visibility.</p>
      </div>

      {/* Form Container */}
      {isLoading ? (
        <div className="h-96 border border-gray-200 rounded-xl bg-white animate-pulse flex items-center justify-center text-gray-400">
          Loading category details...
        </div>
      ) : (
        <CategoryForm 
          initialValues={category} 
          onSave={handleSave} 
        />
      )}
    </div>
  );
}
