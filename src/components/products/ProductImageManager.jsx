import React from 'react';
import { Trash2, Image as ImageIcon } from 'lucide-react';
import FileUploader from '../common/FileUploader';

export default function ProductImageManager({ images = [], onChange }) {
  const handleFilesSelect = (files) => {
    const newImages = files.map((file, idx) => {
      const tempId = Math.random().toString(36).substring(2, 9);
      const imageUrl = URL.createObjectURL(file); // local preview URL
      
      return {
        id: tempId,
        imageUrl,
        altText: '',
        displayOrder: images.length + idx + 1,
        isPrimary: images.length === 0 && idx === 0, // primary if list is currently empty
        file // hold reference for saving/uploading later
      };
    });
    
    onChange([...images, ...newImages]);
  };

  const handleFieldChange = (id, field, value) => {
    const updated = images.map((img) => {
      if (img.id === id) {
        if (field === 'isPrimary') {
          // Reset other images
          return { ...img, isPrimary: true };
        }
        return { ...img, [field]: value };
      }
      if (field === 'isPrimary') {
        return { ...img, isPrimary: false };
      }
      return img;
    });
    onChange(updated);
  };

  const handleRemoveImage = (id) => {
    const imageToRemove = images.find(img => img.id === id);
    let updated = images.filter((img) => img.id !== id);
    
    // Clean up local blob object URL to prevent memory leaks
    if (imageToRemove && imageToRemove.imageUrl.startsWith('blob:')) {
      URL.revokeObjectURL(imageToRemove.imageUrl);
    }

    // Adjust display orders
    updated = updated.map((img, idx) => ({ ...img, displayOrder: idx + 1 }));

    // Reset primary if deleted primary
    if (imageToRemove?.isPrimary && updated.length > 0) {
      updated[0].isPrimary = true;
    }
    
    onChange(updated);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900">Product Images</h3>
        <p className="text-sm text-gray-500 mt-1">Upload product galleries. Drag & drop files. Primary image will be shown on search lists.</p>
      </div>

      <FileUploader onFileSelect={handleFilesSelect} />

      {images.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img) => (
            <div 
              key={img.id} 
              className={`border rounded-lg bg-white overflow-hidden shadow-sm flex flex-col relative transition-all ${
                img.isPrimary ? 'ring-2 ring-blue-500 border-blue-500' : 'border-gray-200'
              }`}
            >
              {img.isPrimary && (
                <div className="absolute top-2 left-2 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow">
                  Primary
                </div>
              )}

              <div className="h-48 bg-gray-50 flex items-center justify-center border-b border-gray-100 overflow-hidden relative group">
                <img 
                  src={img.imageUrl} 
                  alt={img.altText || 'Preview'} 
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
              </div>

              <div className="p-4 space-y-3 flex-grow">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Alt Text</label>
                  <input
                    type="text"
                    value={img.altText}
                    onChange={(e) => handleFieldChange(img.id, 'altText', e.target.value)}
                    placeholder="Describe image for SEO"
                    className="block w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="flex gap-4">
                  <div className="w-1/2">
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Display Order</label>
                    <input
                      type="number"
                      value={img.displayOrder}
                      onChange={(e) => handleFieldChange(img.id, 'displayOrder', Number(e.target.value))}
                      className="block w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:outline-none"
                    />
                  </div>

                  <div className="w-1/2 flex items-end">
                    <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer font-medium select-none mb-2">
                      <input
                        type="radio"
                        checked={img.isPrimary}
                        onChange={() => handleFieldChange(img.id, 'isPrimary', true)}
                        className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      Make Primary
                    </label>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 px-4 py-2 border-t border-gray-100 flex justify-end">
                <button
                  type="button"
                  onClick={() => handleRemoveImage(img.id)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-800 transition-colors p-1"
                >
                  <Trash2 className="h-4 w-4" />
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="border border-dashed border-gray-200 rounded-lg p-12 text-center flex flex-col items-center justify-center bg-gray-50/50">
          <ImageIcon className="h-10 w-10 text-gray-400 mb-2" />
          <p className="text-sm font-medium text-gray-500">No images uploaded yet.</p>
        </div>
      )}
    </div>
  );
}
