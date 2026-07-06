import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Loader2 } from 'lucide-react';

import Tabs from '../common/Tabs';
import ProductImageManager from './ProductImageManager';
import VariantEditor from './VariantEditor';
import TagSelector from './TagSelector';
import { cn } from '../../utils/classNames';

const TABS = [
  { id: 'basic', label: 'Basic Info' },
  { id: 'pricing', label: 'Pricing & Stock' },
  { id: 'images', label: 'Images' },
  { id: 'variants', label: 'Variants' },
  { id: 'tags', label: 'Tags & Attributes' },
  { id: 'seo', label: 'SEO' },
];

const CATEGORIES = [
  { id: 'healing-crystals', name: 'Healing Crystals' },
  { id: 'amethyst', name: 'Amethyst' },
  { id: 'quartz', name: 'Quartz' },
  { id: 'selenite', name: 'Selenite' },
  { id: 'gemstone-spheres', name: 'Gemstone Spheres' },
  { id: 'rose-quartz-sphere', name: 'Rose Quartz Sphere' },
  { id: 'clear-quartz-sphere', name: 'Clear Quartz Sphere' },
  { id: 'tumbled-stones', name: 'Tumbled Stones' },
  { id: 'citrine-tumbled', name: 'Citrine Tumbled' },
  { id: 'pendants', name: 'Pendants' },
  { id: 'lapis-lazuli-pendant', name: 'Lapis Lazuli Pendant' }
];

// static suggested attributes for TagSelector
const SUGGESTED_STONES = ['Amethyst', 'Rose Quartz', 'Clear Quartz', 'Citrine', 'Lapis Lazuli', 'Black Tourmaline', 'Selenite', 'Malachite', 'Fluorite'];
const SUGGESTED_PLANETS = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'];
const SUGGESTED_CHAKRAS = ['Root Chakra', 'Sacral Chakra', 'Solar Plexus Chakra', 'Heart Chakra', 'Throat Chakra', 'Third Eye Chakra', 'Crown Chakra'];
const SUGGESTED_ELEMENTS = ['Earth', 'Water', 'Fire', 'Air', 'Ether'];

export default function ProductForm({ initialValues, isEdit = false, onSave }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('basic');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveAction, setSaveAction] = useState('save'); // 'save' or 'save-continue'

  // Form Fields State
  const [form, setForm] = useState({
    name: '',
    slug: '',
    sku: '',
    categorySlug: '',
    shortDescription: '',
    description: '',
    benefits: [], // array of { title, body }
    usageInstructions: '',

    price: '',
    salePrice: '',
    stockQuantity: '',
    lowStockThreshold: 5,
    weight: '',
    weightUnit: 'grams',
    status: 'DRAFT',
    isFeatured: false,
    isNewArrival: false,

    images: [], // array of image objects
    variants: [], // array of variant objects

    materials: [],
    planets: [],
    chakras: [],
    elements: [],

    metaTitle: '',
    metaDescription: '',
    metaKeywords: ''
  });

  // Validation Errors State
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValues) {
      setForm((prev) => ({
        ...prev,
        ...initialValues,
        price: initialValues.price || '',
        salePrice: initialValues.salePrice || '',
        stockQuantity: initialValues.stockQuantity ?? '',
        lowStockThreshold: initialValues.lowStockThreshold ?? 5,
        benefits: initialValues.benefits || [],
        images: initialValues.images || [],
        variants: initialValues.variants || [],
        materials: initialValues.materials || [],
        planets: initialValues.planets || [],
        chakras: initialValues.chakras || [],
        elements: initialValues.elements || []
      }));
    }
  }, [initialValues]);

  // Compute live discount percentage
  const discountPercent = useMemo(() => {
    const priceNum = Number(form.price);
    const saleNum = Number(form.salePrice);
    if (priceNum > 0 && saleNum > 0 && saleNum < priceNum) {
      return Math.round(((priceNum - saleNum) / priceNum) * 100);
    }
    return 0;
  }, [form.price, form.salePrice]);



  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    // Clear validation error when field is updated
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: null }));
    }
  };

  // Add and remove repeatable benefits handlers
  const handleAddBenefit = () => {
    setForm((prev) => ({
      ...prev,
      benefits: [...prev.benefits, { title: '', body: '' }]
    }));
  };

  const handleBenefitChange = (index, field, value) => {
    const updated = form.benefits.map((b, idx) => {
      if (idx === index) {
        return { ...b, [field]: value };
      }
      return b;
    });
    setForm((prev) => ({ ...prev, benefits: updated }));
  };

  const handleRemoveBenefit = (index) => {
    setForm((prev) => ({
      ...prev,
      benefits: prev.benefits.filter((_, idx) => idx !== index)
    }));
  };

  // Full form validations
  const validateForm = () => {
    const newErrors = {};

    // TAB 1 Basic validations
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.sku.trim()) newErrors.sku = 'SKU is required';
    if (!form.categorySlug) newErrors.categorySlug = 'Category is required';
    if (form.shortDescription && form.shortDescription.length > 500) {
      newErrors.shortDescription = 'Short description cannot exceed 500 characters';
    }

    // TAB 2 Pricing validations
    if (!form.price) {
      newErrors.price = 'Price is required';
    } else if (Number(form.price) <= 0) {
      newErrors.price = 'Price must be greater than 0';
    }

    if (form.salePrice && Number(form.salePrice) >= Number(form.price)) {
      newErrors.salePrice = 'Sale price must be less than the regular price';
    }

    if (form.stockQuantity && Number(form.stockQuantity) < 0) {
      newErrors.stockQuantity = 'Stock quantity cannot be negative';
    }

    // TAB 4 Variants SKU validation
    form.variants.forEach((v, index) => {
      if (!v.sku.trim()) {
        newErrors[`variant_${index}_sku`] = 'Variant SKU is required';
      }
    });

    // TAB 6 SEO limits
    if (form.metaTitle && form.metaTitle.length > 200) {
      newErrors.metaTitle = 'Meta title cannot exceed 200 characters';
    }
    if (form.metaDescription && form.metaDescription.length > 500) {
      newErrors.metaDescription = 'Meta description cannot exceed 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Map fields to specific Tab IDs to trigger the tab error dots
  const tabErrors = useMemo(() => {
    const errorMap = {};
    Object.keys(errors).forEach((key) => {
      if (['name', 'sku', 'categorySlug', 'shortDescription'].includes(key)) {
        errorMap.basic = true;
      }
      if (['price', 'salePrice', 'stockQuantity'].includes(key)) {
        errorMap.pricing = true;
      }
      if (key.startsWith('variant_')) {
        errorMap.variants = true;
      }
      if (['metaTitle', 'metaDescription'].includes(key)) {
        errorMap.seo = true;
      }
    });
    return errorMap;
  }, [errors]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      // Focus on the first tab containing an error
      const tabOrder = ['basic', 'pricing', 'images', 'variants', 'tags', 'seo'];
      const firstErrorTab = tabOrder.find((tabId) => tabErrors[tabId]);
      if (firstErrorTab) {
        setActiveTab(firstErrorTab);
      }
      return;
    }

    setIsSubmitting(true);
    try {
      // Auto generate slug if blank
      let finalForm = { ...form };
      if (!finalForm.slug.trim()) {
        finalForm.slug = finalForm.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)+/g, '');
      }

      await onSave(finalForm, saveAction);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* TABS CONTAINER */}
      <div className="bg-admin-surface rounded-xl border border-admin-border px-4 py-3 shadow-sm">
        <Tabs
          tabs={TABS}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          errors={tabErrors}
        />
      </div>

      {/* FORM CONTENT WINDOW */}
      <div className="bg-admin-surface rounded-xl border border-admin-border p-4 sm:p-6 shadow-sm min-h-[420px]">
        {/* TAB 1: BASIC INFO */}
        {activeTab === 'basic' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Product Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  id="name"
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className={cn(
                    "block w-full rounded-lg border px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-1",
                    errors.name 
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500" 
                      : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  )}
                  placeholder="e.g. Premium Amethyst Cluster"
                />
                {errors.name && (
                  <p className="text-red-600 text-xs mt-1">{errors.name}</p>
                )}
              </div>

              {/* SKU */}
              <div>
                <label htmlFor="sku" className="block text-sm font-medium text-gray-700 mb-1">
                  SKU Code *
                </label>
                <input
                  type="text"
                  id="sku"
                  value={form.sku}
                  onChange={(e) => handleChange('sku', e.target.value)}
                  className={cn(
                    "block w-full rounded-lg border px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 font-mono",
                    errors.sku 
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500" 
                      : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  )}
                  placeholder="e.g. AM-CL-V01"
                />
                {errors.sku && (
                  <p className="text-red-650 text-xs mt-1">{errors.sku}</p>
                )}
              </div>

              {/* Slug */}
              <div>
                <label htmlFor="slug" className="block text-sm font-medium text-gray-700 mb-1">
                  Product Slug
                </label>
                <input
                  type="text"
                  id="slug"
                  value={form.slug}
                  onChange={(e) => handleChange('slug', e.target.value)}
                  className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
                  placeholder="e.g. premium-amethyst-cluster"
                />
                <p className="text-xs text-gray-400 mt-1">Auto-generated from name if left blank.</p>
              </div>

              {/* Category */}
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                  Category *
                </label>
                <select
                  id="category"
                  value={form.categorySlug}
                  onChange={(e) => {
                    handleChange('categorySlug', e.target.value);
                  }}
                  className={cn(
                    "block w-full rounded-lg border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1",
                    errors.categorySlug 
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500" 
                      : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  )}
                >
                  <option value="">Select Category</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                {errors.categorySlug && (
                  <p className="text-red-650 text-xs mt-1">{errors.categorySlug}</p>
                )}
              </div>
            </div>

            {/* Short Description (w/ Char Counter) */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label htmlFor="shortDescription" className="block text-sm font-medium text-gray-700">
                  Short Description
                </label>
                <span className={cn(
                  "text-xs font-semibold",
                  (form.shortDescription?.length || 0) > 500 ? "text-red-600" : "text-gray-400"
                )}>
                  {form.shortDescription?.length || 0} / 500
                </span>
              </div>
              <textarea
                id="shortDescription"
                rows={3}
                value={form.shortDescription}
                onChange={(e) => handleChange('shortDescription', e.target.value)}
                maxLength={520}
                className={cn(
                  "block w-full rounded-lg border px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-1",
                  errors.shortDescription 
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500" 
                    : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                )}
                placeholder="Brief summary shown in product previews..."
              />
              {errors.shortDescription && (
                <p className="text-red-650 text-xs mt-1">{errors.shortDescription}</p>
              )}
            </div>

            {/* Full Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                id="description"
                rows={8}
                value={form.description}
                onChange={(e) => handleChange('description', e.target.value)}
                className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="Provide details on geological traits, quality parameters and energetic elements..."
              />
            </div>

            {/* Usage Instructions */}
            <div>
              <label htmlFor="usageInstructions" className="block text-sm font-medium text-gray-700 mb-1">
                Usage / Meditation Instructions
              </label>
              <textarea
                id="usageInstructions"
                rows={3}
                value={form.usageInstructions}
                onChange={(e) => handleChange('usageInstructions', e.target.value)}
                className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="e.g. How to cleanse the gemstone, charge it under moonlight, or focus intent..."
              />
            </div>

            {/* Repeatable Key-Value Benefits List */}
            <div className="border-t border-gray-200 pt-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">Healing & Spiritual Benefits</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Define core metaphysical benefits or crystal parameters.</p>
                </div>
                <button
                  type="button"
                  onClick={handleAddBenefit}
                  className="inline-flex items-center gap-1.5 rounded bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-semibold h-8 px-3"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Benefit
                </button>
              </div>

              {form.benefits.length > 0 ? (
                <div className="space-y-3">
                  {form.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex gap-4 items-start">
                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          value={benefit.title}
                          onChange={(e) => handleBenefitChange(idx, 'title', e.target.value)}
                          placeholder="e.g. Emotional Healing"
                          className="block w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                        <input
                          type="text"
                          value={benefit.body}
                          onChange={(e) => handleBenefitChange(idx, 'body', e.target.value)}
                          placeholder="e.g. Promotes tranquility and reduces anxious thoughts."
                          className="block w-full sm:col-span-2 rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveBenefit(idx)}
                        className="p-2 rounded text-gray-400 hover:text-red-650 hover:bg-red-50 transition-colors mt-0.5"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 border border-dashed rounded-lg bg-gray-50/50">
                  <p className="text-xs text-gray-500">No custom benefits defined.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: PRICING & STOCK */}
        {activeTab === 'pricing' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Regular Price */}
              <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                  Regular Price *
                </label>
                <div className="relative rounded-md shadow-sm">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <span className="text-gray-400 text-sm">₹</span>
                  </div>
                  <input
                    type="number"
                    id="price"
                    value={form.price}
                    onChange={(e) => handleChange('price', e.target.value)}
                    className={cn(
                      "block w-full rounded-lg border pl-8 pr-3 py-2 text-sm focus:outline-none focus:ring-1",
                      errors.price 
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500" 
                        : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    )}
                    placeholder="Regular Retail Price"
                  />
                </div>
                {errors.price && (
                  <p className="text-red-650 text-xs mt-1">{errors.price}</p>
                )}
              </div>

              {/* Sale Price + Discount Preview */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label htmlFor="salePrice" className="block text-sm font-medium text-gray-700">
                    Sale Price
                  </label>
                  {discountPercent > 0 && (
                    <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full border border-green-150 animate-pulse">
                      &rarr; {discountPercent}% off
                    </span>
                  )}
                </div>
                <div className="relative rounded-md shadow-sm">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <span className="text-gray-400 text-sm">₹</span>
                  </div>
                  <input
                    type="number"
                    id="salePrice"
                    value={form.salePrice}
                    onChange={(e) => handleChange('salePrice', e.target.value)}
                    className={cn(
                      "block w-full rounded-lg border pl-8 pr-3 py-2 text-sm focus:outline-none focus:ring-1",
                      errors.salePrice 
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500" 
                        : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    )}
                    placeholder="Discount Sale Price"
                  />
                </div>
                {errors.salePrice && (
                  <p className="text-red-650 text-xs mt-1">{errors.salePrice}</p>
                )}
              </div>

              {/* Stock Quantity */}
              <div>
                <label htmlFor="stockQuantity" className="block text-sm font-medium text-gray-700 mb-1">
                  Stock Quantity
                </label>
                <input
                  type="number"
                  id="stockQuantity"
                  value={form.stockQuantity}
                  onChange={(e) => handleChange('stockQuantity', e.target.value)}
                  className={cn(
                    "block w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-1",
                    errors.stockQuantity 
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500" 
                      : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  )}
                  placeholder="e.g. 50"
                />
                {errors.stockQuantity && (
                  <p className="text-red-650 text-xs mt-1">{errors.stockQuantity}</p>
                )}
              </div>

              {/* Low Stock Threshold */}
              <div>
                <label htmlFor="lowStockThreshold" className="block text-sm font-medium text-gray-700 mb-1">
                  Low Stock Warning Threshold
                </label>
                <input
                  type="number"
                  id="lowStockThreshold"
                  value={form.lowStockThreshold}
                  onChange={(e) => handleChange('lowStockThreshold', Number(e.target.value))}
                  className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="Default: 5"
                />
              </div>

              {/* Weight */}
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-1">
                    Weight
                  </label>
                  <input
                    type="number"
                    id="weight"
                    value={form.weight}
                    onChange={(e) => handleChange('weight', e.target.value)}
                    className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="Item weight"
                  />
                </div>
                <div>
                  <label htmlFor="weightUnit" className="block text-sm font-medium text-gray-700 mb-1">
                    Unit
                  </label>
                  <select
                    id="weightUnit"
                    value={form.weightUnit}
                    onChange={(e) => handleChange('weightUnit', e.target.value)}
                    className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="grams">Grams (g)</option>
                    <option value="kg">Kilograms (kg)</option>
                  </select>
                </div>
              </div>

              {/* Status Select */}
              <div>
                <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  id="status"
                  value={form.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                  className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="DRAFT">Draft</option>
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                  <option value="OUT_OF_STOCK">Out of Stock</option>
                </select>
              </div>
            </div>

            {/* Featured and New Arrival Toggles */}
            <div className="flex flex-wrap gap-6 pt-4">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) => handleChange('isFeatured', e.target.checked)}
                  className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 flex-shrink-0"
                />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-gray-700">Featured Product</span>
                  <span className="text-xs text-gray-400">Showcases item inside store landing hero grid.</span>
                </div>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isNewArrival}
                  onChange={(e) => handleChange('isNewArrival', e.target.checked)}
                  className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 flex-shrink-0"
                />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-gray-700">New Arrival</span>
                  <span className="text-xs text-gray-400">Appends the visual "Sparkle" badge tag.</span>
                </div>
              </label>
            </div>
          </div>
        )}

        {/* TAB 3: IMAGES */}
        {activeTab === 'images' && (
          <ProductImageManager
            images={form.images}
            onChange={(updated) => handleChange('images', updated)}
          />
        )}

        {/* TAB 4: VARIANTS */}
        {activeTab === 'variants' && (
          <VariantEditor
            variants={form.variants}
            onChange={(updated) => handleChange('variants', updated)}
          />
        )}

        {/* TAB 5: TAGS & SPIRITUAL ATTRIBUTES */}
        {activeTab === 'tags' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Spiritual & Metaphysical Properties</h3>
              <p className="text-sm text-gray-500 mt-1">Assign matching chakras, planets, and elemental energies to help customers filter.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TagSelector
                label="Materials / Stone Type"
                placeholder="Search or add stone type..."
                suggestedTags={SUGGESTED_STONES}
                selectedTags={form.materials}
                onChange={(updated) => handleChange('materials', updated)}
              />

              <TagSelector
                label="Ruling Planets"
                placeholder="Search or add planetary links..."
                suggestedTags={SUGGESTED_PLANETS}
                selectedTags={form.planets}
                onChange={(updated) => handleChange('planets', updated)}
              />

              <TagSelector
                label="Target Chakras"
                placeholder="Search or add chakra links..."
                suggestedTags={SUGGESTED_CHAKRAS}
                selectedTags={form.chakras}
                onChange={(updated) => handleChange('chakras', updated)}
              />

              <TagSelector
                label="Associated Elements"
                placeholder="Search or add elements..."
                suggestedTags={SUGGESTED_ELEMENTS}
                selectedTags={form.elements}
                onChange={(updated) => handleChange('elements', updated)}
              />
            </div>
          </div>
        )}

        {/* TAB 6: SEO */}
        {activeTab === 'seo' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Search Engine Optimization</h3>
              <p className="text-sm text-gray-500 mt-1">Configure search preview details to boost Google SERP placements.</p>
            </div>

            <div className="space-y-4">
              {/* Meta Title */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label htmlFor="metaTitle" className="block text-sm font-medium text-gray-700">
                    Meta Title
                  </label>
                  <span className={cn(
                    "text-xs font-semibold",
                    (form.metaTitle?.length || 0) > 200 ? "text-red-600" : "text-gray-400"
                  )}>
                    {form.metaTitle?.length || 0} / 200
                  </span>
                </div>
                <input
                  type="text"
                  id="metaTitle"
                  value={form.metaTitle}
                  onChange={(e) => handleChange('metaTitle', e.target.value)}
                  maxLength={220}
                  className={cn(
                    "block w-full rounded-lg border px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-1",
                    errors.metaTitle 
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500" 
                      : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  )}
                  placeholder="Primary SEO title tag"
                />
                {errors.metaTitle && (
                  <p className="text-red-650 text-xs mt-1">{errors.metaTitle}</p>
                )}
              </div>

              {/* Meta Description */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label htmlFor="metaDescription" className="block text-sm font-medium text-gray-700">
                    Meta Description
                  </label>
                  <span className={cn(
                    "text-xs font-semibold",
                    (form.metaDescription?.length || 0) > 500 ? "text-red-600" : "text-gray-400"
                  )}>
                    {form.metaDescription?.length || 0} / 500
                  </span>
                </div>
                <textarea
                  id="metaDescription"
                  rows={4}
                  value={form.metaDescription}
                  onChange={(e) => handleChange('metaDescription', e.target.value)}
                  maxLength={520}
                  className={cn(
                    "block w-full rounded-lg border px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-1",
                    errors.metaDescription 
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500" 
                      : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  )}
                  placeholder="Short outline summarizing product attributes for Google snippet..."
                />
                {errors.metaDescription && (
                  <p className="text-red-650 text-xs mt-1">{errors.metaDescription}</p>
                )}
              </div>

              {/* Meta Keywords */}
              <div>
                <label htmlFor="metaKeywords" className="block text-sm font-medium text-gray-700 mb-1">
                  Meta Keywords
                </label>
                <input
                  type="text"
                  id="metaKeywords"
                  value={form.metaKeywords}
                  onChange={(e) => handleChange('metaKeywords', e.target.value)}
                  className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="e.g. amethyst, healing crystal, crown chakra"
                />
                <p className="text-xs text-gray-400 mt-1">Separate keywords using comma tags.</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* STICKY FOOTER */}
      <div className="sticky bottom-0 left-0 right-0 bg-admin-surface/95 backdrop-blur border-t border-admin-border py-3 px-4 sm:px-6 rounded-b-xl shadow-lg z-20">
        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
          {/* Cancel — left on desktop, bottom on mobile */}
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="inline-flex items-center justify-center rounded-lg text-sm font-semibold border border-admin-border bg-admin-surface hover:bg-admin-bg text-admin-text-secondary h-10 px-5 w-full sm:w-auto transition-colors"
          >
            Cancel
          </button>

          {/* Save buttons — right on desktop, top on mobile */}
          <div className="flex flex-col sm:flex-row gap-2">
            {isEdit && (
              <button
                type="submit"
                onClick={() => setSaveAction('save-continue')}
                disabled={isSubmitting}
                className="inline-flex items-center justify-center rounded-lg text-sm font-semibold border border-admin-brand text-admin-brand hover:bg-admin-brand-light h-10 px-4 gap-2 disabled:opacity-50 w-full sm:w-auto transition-colors"
              >
                {isSubmitting && saveAction === 'save-continue' && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}
                Save & Continue Editing
              </button>
            )}

            <button
              type="submit"
              onClick={() => setSaveAction('save')}
              disabled={isSubmitting}
              className="inline-flex items-center justify-center rounded-lg text-sm font-semibold bg-admin-brand hover:bg-admin-brand/90 text-white h-10 px-5 gap-2 disabled:opacity-50 shadow w-full sm:w-auto transition-colors"
            >
              {isSubmitting && saveAction === 'save' && (
                <Loader2 className="h-4 w-4 animate-spin" />
              )}
              Save Product
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
