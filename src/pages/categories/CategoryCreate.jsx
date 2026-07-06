import React from 'react';
import { useNavigate } from 'react-router-dom';
import CategoryForm from '../../components/categories/CategoryForm';
import useToast from '../../hooks/useToast';
import { categoryService } from '../../services/categoryService';

export default function CategoryCreate() {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleSave = async (formData) => {
    try {
      await categoryService.create(formData);
      addToast('Category created successfully', 'success');
      navigate('/categories');
    } catch (err) {
      addToast(err.message || 'Failed to create category', 'error');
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
          <span className="text-gray-900">Add Category</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight mt-1">Add Category</h1>
        <p className="text-sm text-gray-500 mt-1">Create a new category.</p>
      </div>

      {/* Form Container */}
      <CategoryForm onSave={handleSave} />
    </div>
  );
}
