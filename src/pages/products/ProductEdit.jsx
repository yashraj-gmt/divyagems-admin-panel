import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductForm from '../../components/products/ProductForm';
import useToast from '../../hooks/useToast';
import { ProductStatusEnum } from '../../constants/productStatus';

// Mock list to pre-fill the Edit details for demonstration
const mockProducts = [
  {
    id: 1,
    name: 'Amethyst Cluster',
    sku: 'AM-CL-01',
    categorySlug: 'healing-crystals',
    price: 1500,
    salePrice: 1250,
    stockQuantity: 15,
    lowStockThreshold: 5,
    status: ProductStatusEnum.ACTIVE,
    isFeatured: true,
    isNewArrival: false,
    shortDescription: 'Beautiful amethyst crystal clusters direct from Uruguay. Perfect for crown chakra activation.',
    description: 'A deep purple amethyst cluster cluster that emits peaceful energies. Perfect addition to meditation tables, work desks, and crystal gridding layouts.',
    benefits: [
      { title: 'Chakra connection', body: 'Deeply cleanses and activates the Crown and Third Eye chakras.' },
      { title: 'Stress Relief', body: 'Radiates soothing peace to diminish anxious feelings.' }
    ],
    usageInstructions: 'Cleanse under moonlight or run under natural spring waters once a week.',
    materials: ['Amethyst'],
    planets: ['Saturn'],
    chakras: ['Crown Chakra', 'Third Eye Chakra'],
    elements: ['Ether'],
    metaTitle: 'Natural Uruguay Amethyst Crystal Cluster | Divya Gems',
    metaDescription: 'Buy premium amethyst clusters direct from Uruguay. Spiritual gemstone details for meditation grids.',
    metaKeywords: 'amethyst, crown chakra, uruguay cluster',
    images: [
      { id: 'img-1', imageUrl: 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=400&auto=format&fit=crop&q=60', altText: 'Amethyst Cluster Main', displayOrder: 1, isPrimary: true }
    ],
    variants: [
      { id: 'var-1', colorName: 'Deep Purple', colorHex: '#4a154b', sku: 'AM-CL-DP-01', stockQuantity: 10, isActive: true }
    ]
  }
];

export default function ProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading product detail by ID from endpoint
    const timer = setTimeout(() => {
      const found = mockProducts.find((p) => p.id === Number(id));
      if (found) {
        setProduct(found);
      } else {
        // Fallback placeholder values if ID is not matching mock item
        setProduct({
          id: Number(id),
          name: `Gemstone Item #${id}`,
          sku: `GEM-SKU-${id}`,
          price: 999,
          status: ProductStatusEnum.DRAFT
        });
      }
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [id]);

  const handleSave = async (formData, action) => {
    // Simulate saving endpoint trigger
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    addToast('Product updated successfully', 'success');
    
    if (action === 'save') {
      navigate('/products');
    } else {
      // Just update local form preview state if continuing edit
      setProduct(formData);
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
          <span className="text-gray-900">Edit Product</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight mt-1">Edit Product</h1>
        <p className="text-sm text-gray-500 mt-1">Update specifications, prices, images or inventory attributes.</p>
      </div>

      {/* FORM */}
      {isLoading ? (
        <div className="h-96 border border-gray-200 rounded-xl bg-white animate-pulse flex items-center justify-center text-gray-400">
          Loading product form details...
        </div>
      ) : (
        <ProductForm initialValues={product} isEdit={true} onSave={handleSave} />
      )}
    </div>
  );
}
