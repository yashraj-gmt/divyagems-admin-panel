import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../common/Input';
import Textarea from '../common/Textarea';
import FileUploader from '../common/FileUploader';
import { Trash2 } from 'lucide-react';

export default function CategoryForm({
  initialValues = null,
  onSave
}) {
  const navigate = useNavigate();

  // Form Fields State
  const [form, setForm] = useState({
    name: '',
    slug: '',
    description: '',
    displayOrder: 0,
    isActive: true,
    imageUrl: ''
  });

  const [errors, setErrors] = useState({});
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync initial values when they load
  useEffect(() => {
    if (initialValues) {
      setForm({
        name: initialValues.name || '',
        slug: initialValues.slug || '',
        description: initialValues.description || '',
        displayOrder: initialValues.displayOrder ?? 0,
        isActive: initialValues.isActive ?? true,
        imageUrl: initialValues.imageUrl || ''
      });
      setIsSlugManuallyEdited(!!initialValues.slug);
    }
  }, [initialValues]);

  // Generate slug from name
  const slugify = (text) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const handleNameChange = (e) => {
    const nameVal = e.target.value;
    setForm(prev => {
      const updated = { ...prev, name: nameVal };
      if (!isSlugManuallyEdited) {
        updated.slug = slugify(nameVal);
      }
      return updated;
    });

    if (errors.name) {
      setErrors(prev => ({ ...prev, name: null }));
    }
  };

  const handleSlugChange = (e) => {
    const slugVal = e.target.value;
    setIsSlugManuallyEdited(true);
    setForm(prev => ({ ...prev, slug: slugVal }));
    
    if (errors.slug) {
      setErrors(prev => ({ ...prev, slug: null }));
    }
  };

  const handleInputChange = (field, val) => {
    setForm(prev => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleFileSelect = (files) => {
    if (files && files[0]) {
      const file = files[0];
      const url = URL.createObjectURL(file);
      handleInputChange('imageUrl', url);
    }
  };

  const handleRemoveImage = () => {
    handleInputChange('imageUrl', '');
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Category name is required';
    
    const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
    if (form.slug.trim() && !slugPattern.test(form.slug.trim())) {
      newErrors.slug = 'Slug must contain only lowercase alphanumeric characters and hyphens';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSave({
        ...form,
        name: form.name.trim(),
        slug: form.slug.trim() || slugify(form.name)
      });
    } catch (err) {
      setErrors({ submit: err.message || 'Failed to save category' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {errors.submit && (
        <div className="p-4 bg-admin-danger-bg border border-admin-danger/20 rounded-lg text-admin-danger text-sm">
          {errors.submit}
        </div>
      )}

      <div className="bg-white p-6 rounded-xl border border-admin-border shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column: Basic Details */}
          <div className="space-y-4">
            {/* Name */}
            <Input
              label="Name"
              id="cat-name"
              value={form.name}
              onChange={handleNameChange}
              error={errors.name}
              required
              placeholder="e.g. Healing Crystals"
            />

            {/* Slug */}
            <div>
              <Input
                label="Slug"
                id="cat-slug"
                value={form.slug}
                onChange={handleSlugChange}
                error={errors.slug}
                placeholder="e.g. healing-crystals"
              />
              <p className="text-xs text-admin-text-secondary mt-1">
                Auto-generated from name if left blank
              </p>
            </div>



            {/* Display Order */}
            <Input
              label="Display Order"
              id="cat-order"
              type="number"
              value={form.displayOrder}
              onChange={(e) => handleInputChange('displayOrder', parseInt(e.target.value) || 0)}
              error={errors.displayOrder}
              min={0}
            />
          </div>

          {/* Right Column: Description & Media */}
          <div className="space-y-4">
            {/* Description */}
            <Textarea
              label="Description"
              id="cat-description"
              value={form.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              error={errors.description}
              placeholder="Enter category description..."
              rows={4}
            />

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category Image
              </label>
              {form.imageUrl ? (
                <div className="relative group rounded-lg overflow-hidden border border-admin-border bg-admin-bg flex items-center justify-center p-2 h-36 w-full">
                  <img
                    src={form.imageUrl}
                    alt="Preview"
                    className="max-h-full max-w-full object-contain rounded"
                  />
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-admin-danger border border-red-200 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer shadow-sm"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <FileUploader
                  onFileSelect={handleFileSelect}
                  className="py-6 border-admin-border"
                />
              )}
            </div>
          </div>
        </div>

        {/* Active Toggle Switch */}
        <div className="flex items-center justify-between py-4 border-t border-admin-border">
          <div>
            <h3 className="text-sm font-semibold text-admin-text-primary">Status</h3>
            <p className="text-xs text-admin-text-secondary mt-0.5">
              Control whether this category is visible in the shop catalog.
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => handleInputChange('isActive', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-admin-brand"></div>
            <span className="ml-3 text-sm font-semibold text-admin-text-primary">
              {form.isActive ? 'Active' : 'Inactive'}
            </span>
          </label>
        </div>
      </div>

      {/* Actions Footer */}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => navigate('/categories')}
          disabled={isSubmitting}
          className="rounded-lg border border-admin-border bg-admin-surface hover:bg-admin-bg text-admin-text-secondary font-semibold text-sm px-6 h-10 transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-admin-brand hover:bg-admin-brand/90 text-white font-semibold text-sm px-8 h-10 transition-all flex items-center justify-center gap-2 shadow cursor-pointer disabled:opacity-55"
        >
          {isSubmitting ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  );
}
