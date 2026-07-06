import React from 'react';
import { cn } from '../../utils/classNames';

export default function Textarea({ label, error, required, className, id, ...props }) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <textarea
        id={id}
        className={cn(
          "block w-full rounded-lg border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 transition-colors min-h-[80px]",
          error
            ? "border-admin-danger focus:border-admin-danger focus:ring-admin-danger"
            : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
        )}
        {...props}
      />
      {error && (
        <p className="text-admin-danger text-xs mt-1">{error}</p>
      )}
    </div>
  );
}
