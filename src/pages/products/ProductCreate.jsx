import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProductForm from '../../components/products/ProductForm';
import useToast from '../../hooks/useToast';

export default function ProductCreate() {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleSave = async (formData, action) => {
    // Simulate API request saving
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    addToast('Product created successfully', 'success');
    
    if (action === 'save') {
      navigate('/products');
    }
  };

  return (
    <div className="space-y-6 p-6 pb-12 max-w-7xl mx-auto">
      {/* HEADER */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <span>Admin</span>
          <span>/</span>
          <span>Products</span>
          <span>/</span>
          <span className="text-gray-900">Add Product</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight mt-1">Add Product</h1>
        <p className="text-sm text-gray-500 mt-1">Create a new crystal, gemstone, or spiritual jewelry item.</p>
      </div>

      {/* FORM */}
      <ProductForm onSave={handleSave} />
    </div>
  );
}
