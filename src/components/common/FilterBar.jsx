import React, { useState } from 'react';
import { SlidersHorizontal, ChevronDown, ChevronUp, X } from 'lucide-react';
import { cn } from '../../utils/classNames';

export default function FilterBar({ 
  children, 
  activeFilters = {}, 
  onClearFilter, 
  onClearAll,
  filterLabels = {} 
}) {
  const [isOpen, setIsOpen] = useState(false);

  const activeKeys = Object.entries(activeFilters).filter(([_, val]) => {
    if (val === undefined || val === null || val === '') return false;
    if (Array.isArray(val) && val.length === 0) return false;
    if (typeof val === 'boolean' && !val) return false;
    return true;
  });

  const hasActiveFilters = activeKeys.length > 0;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm space-y-4">
      {/* Mobile Header / Expand Button */}
      <div className="flex items-center justify-between lg:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 text-sm font-medium text-gray-750 hover:text-gray-900 border border-gray-300 rounded-lg px-4 py-2 w-full justify-between"
        >
          <span className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4" />
            Filters {hasActiveFilters && `(${activeKeys.length})`}
          </span>
          {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
      </div>

      {/* Filter inputs (desktop visible, mobile conditional) */}
      <div className={cn(
        "lg:block",
        isOpen ? "block" : "hidden"
      )}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {children}
        </div>
      </div>

      {/* Active chips row */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-105">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Active Filters:</span>
          {activeKeys.map(([key, val]) => {
            let displayVal = val;
            if (typeof val === 'boolean') displayVal = key;
            const label = filterLabels[key] || `${key}: ${displayVal}`;
            
            return (
              <span 
                key={key} 
                className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 border border-blue-100"
              >
                {label}
                <button
                  onClick={() => onClearFilter(key)}
                  className="group rounded-full p-0.5 hover:bg-blue-105 transition-colors"
                >
                  <X className="h-3 w-3 text-blue-500 group-hover:text-blue-700" />
                </button>
              </span>
            );
          })}
          <button
            onClick={onClearAll}
            className="text-xs font-medium text-blue-600 hover:text-blue-500 underline ml-auto"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
