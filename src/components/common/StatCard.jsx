import React from 'react';
import { cn } from '../../utils/classNames';

export default function StatCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  variant = 'default',
  isLoading = false
}) {
  if (isLoading) {
    return (
      <div className="rounded-lg border border-admin-border bg-admin-surface p-6 shadow-sm animate-pulse">
        <div className="flex items-center justify-between pb-4">
          <div className="h-4 w-24 bg-admin-bg rounded"></div>
          <div className="h-5 w-5 bg-admin-bg rounded-full"></div>
        </div>
        <div className="h-8 w-32 bg-admin-bg rounded mt-2"></div>
      </div>
    );
  }

  const isRevenue = variant === 'revenue';

  return (
    <div 
      className={cn(
        "relative rounded-lg border border-admin-border bg-admin-surface p-6 shadow-sm transition-all hover:shadow-md",
        isRevenue && "border-l-4 border-l-admin-brand pl-5" // Brand accent left border
      )}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-admin-text-secondary">{title}</h3>
        {Icon && <Icon className="h-5 w-5 text-admin-text-disabled" />}
      </div>
      <div className="mt-4 flex items-baseline gap-2">
        <div className={cn("text-2xl font-bold text-admin-text-primary", isRevenue && "text-3xl font-semibold")}>
          {value}
        </div>
        {trend && (
          <span className={cn(
            "text-xs font-semibold",
            trend.isPositive ? "text-admin-success" : "text-admin-danger"
          )}>
            {trend.isPositive ? '+' : ''}{trend.value}%
          </span>
        )}
      </div>
    </div>
  );
}
