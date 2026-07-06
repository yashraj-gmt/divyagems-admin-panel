import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { OrderStatusDetails } from '../../constants/orderStatus';

// Extract hex colors from tailwind classes for Recharts
const colorMap = {
  'bg-yellow-100 text-yellow-800': '#eab308', // yellow-500
  'bg-blue-100 text-blue-800': '#3b82f6',   // blue-500
  'bg-purple-100 text-purple-800': '#a855f7', // purple-500
  'bg-green-100 text-green-800': '#22c55e',  // green-500
  'bg-red-100 text-red-800': '#ef4444',     // red-500
  'bg-gray-100 text-gray-800': '#6b7280',   // gray-500
};

export default function OrdersByStatusChart({ data, isLoading }) {
  if (isLoading) {
    return (
      <div className="h-80 w-full bg-gray-100 animate-pulse rounded-xl flex items-center justify-center">
        <span className="text-gray-400">Loading chart...</span>
      </div>
    );
  }

  // Map the status details to the data to get correct colors
  const chartData = data.map(item => {
    const details = OrderStatusDetails[item.status];
    return {
      ...item,
      name: details ? details.label : item.status,
      color: details ? colorMap[details.color] || '#6b7280' : '#6b7280'
    };
  });

  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={80}
            outerRadius={110}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
          />
          <Legend verticalAlign="bottom" height={36} iconType="circle" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
