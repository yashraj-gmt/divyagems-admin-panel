import React, { useRef, useState } from 'react';
import { Upload, X, FileImage } from 'lucide-react';
import { cn } from '../../utils/classNames';

export default function FileUploader({ onFileSelect, className }) {
  const fileInputRef = useRef(null);
  const [isDragActive, setIsDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(Array.from(e.target.files));
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      onDragEnter={handleDrag}
      onDragOver={handleDrag}
      onDragLeave={handleDrag}
      onDrop={handleDrop}
      onClick={triggerFileInput}
      className={cn(
        "border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2",
        isDragActive 
          ? "border-blue-500 bg-blue-50/50" 
          : "border-gray-300 hover:border-blue-500 hover:bg-gray-50/50",
        className
      )}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileInputChange}
        className="hidden"
      />
      <div className="rounded-full bg-blue-50 p-3 text-blue-600">
        <Upload className="h-6 w-6" />
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-700">Drag & drop files or click to upload</p>
        <p className="text-xs text-gray-500 mt-1">Accepts PNG, JPG, JPEG, WEBP up to 5MB</p>
      </div>
    </div>
  );
}
