import React from 'react';
import { cn } from '../../utils/classNames';

export default function Tabs({ tabs, activeTab, onTabChange, errors = {} }) {
  return (
    <div className="flex gap-1 overflow-x-auto no-scrollbar" role="tablist">
      {tabs.map((tab) => {
        const isActive   = activeTab === tab.id;
        const hasError   = errors[tab.id] === true;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "relative flex items-center gap-1.5 whitespace-nowrap px-4 py-2.5 rounded-lg text-sm font-semibold transition-all flex-shrink-0",
              isActive
                ? "bg-admin-brand text-white shadow-sm"
                : "text-admin-text-secondary hover:bg-admin-bg hover:text-admin-text-primary",
              hasError && !isActive && "text-admin-danger"
            )}
          >
            {tab.label}
            {hasError && (
              <span
                className={cn(
                  "h-2 w-2 rounded-full block flex-shrink-0",
                  isActive ? "bg-white/70" : "bg-admin-danger"
                )}
                title="Contains validation errors"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
