import React from 'react';
import { cn } from '../../utils/classNames';

export default function Table({ columns, data, className }) {
  return (
    <div className={cn("overflow-hidden rounded-lg border border-admin-border bg-admin-surface", className)}>
      {/* Desktop view: hidden under sm, visible sm and above */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="min-w-full divide-y divide-admin-border">
          <thead className="bg-admin-bg">
            <tr>
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider h-14"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-admin-surface divide-y divide-admin-border">
            {data.map((row, rowIdx) => (
              <tr key={rowIdx} className="hover:bg-admin-bg h-14 transition-colors">
                {columns.map((col, colIdx) => (
                  <td key={colIdx} className="px-6 py-4 whitespace-nowrap text-sm text-admin-text-primary font-medium">
                    {col.cell ? col.cell(row) : row[col.accessorKey]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Card-Per-Row View: visible under sm, hidden sm and above */}
      <div className="block sm:hidden divide-y divide-admin-border bg-admin-surface">
        {data.map((row, rowIdx) => (
          <div key={rowIdx} className="p-4 space-y-2 hover:bg-admin-bg/50">
            {columns.map((col, colIdx) => (
              <div key={colIdx} className="flex justify-between items-start gap-4 text-xs">
                <span className="font-semibold text-admin-text-secondary uppercase tracking-wide flex-shrink-0">
                  {col.header}
                </span>
                <span className="text-admin-text-primary text-right font-medium min-w-0 break-words">
                  {col.cell ? col.cell(row) : row[col.accessorKey]}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>

      {data.length === 0 && (
        <div className="p-8 text-center text-sm text-admin-text-disabled bg-admin-surface">
          No data available
        </div>
      )}
    </div>
  );
}
