import React from 'react';
import { X, CheckCircle, AlertTriangle, AlertCircle, Info } from 'lucide-react';
import { cn } from '../../utils/classNames';

export default function Toast({ message, type = 'success', onClose }) {
  const icons = {
    success: <CheckCircle className="h-5 w-5 text-green-500" />,
    warning: <AlertTriangle className="h-5 w-5 text-amber-500" />,
    error: <AlertCircle className="h-5 w-5 text-red-500" />,
    info: <Info className="h-5 w-5 text-blue-500" />,
  };

  const bgColors = {
    success: 'bg-white border-l-4 border-green-500 shadow-md',
    warning: 'bg-white border-l-4 border-amber-500 shadow-md',
    error: 'bg-white border-l-4 border-red-500 shadow-md',
    info: 'bg-white border-l-4 border-blue-500 shadow-md',
  };

  return (
    <div
      className={cn(
        "flex items-center gap-3 w-80 max-w-sm p-4 rounded-lg border border-gray-100 transition-all duration-300 pointer-events-auto",
        bgColors[type]
      )}
      role="alert"
    >
      <div className="flex-shrink-0">{icons[type]}</div>
      <div className="flex-grow text-sm font-medium text-gray-800">{message}</div>
      <button
        onClick={onClose}
        className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
