import React from 'react';
import { cn } from '../../utils/classNames';

export default function Badge({ children, className, ...props }) {
  // Identify status dot color classes based on semantic layout classes for colorblind accessibility
  const showDot = className && (
    className.includes('green') || 
    className.includes('red') || 
    className.includes('yellow') || 
    className.includes('blue') || 
    className.includes('purple') || 
    className.includes('amber') ||
    className.includes('admin-success') ||
    className.includes('admin-warning') ||
    className.includes('admin-danger') ||
    className.includes('admin-info')
  );

  let dotColorClass = 'bg-admin-text-disabled';
  if (className) {
    if (className.includes('green') || className.includes('admin-success')) dotColorClass = 'bg-admin-success';
    if (className.includes('red') || className.includes('admin-danger')) dotColorClass = 'bg-admin-danger';
    if (className.includes('yellow') || className.includes('amber') || className.includes('admin-warning')) dotColorClass = 'bg-admin-warning';
    if (className.includes('blue') || className.includes('purple') || className.includes('admin-info')) dotColorClass = 'bg-admin-info';
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold border border-transparent select-none",
        className
      )}
      {...props}
    >
      {showDot && (
        <span className={cn("h-1.5 w-1.5 rounded-full flex-shrink-0", dotColorClass)} aria-hidden="true" />
      )}
      {children}
    </span>
  );
}
