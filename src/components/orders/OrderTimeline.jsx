import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  Truck, 
  XCircle, 
  HelpCircle,
  PackageCheck
} from 'lucide-react';
import { OrderStatusEnum } from '../../constants/orderStatus';
import { cn } from '../../utils/classNames';

export default function OrderTimeline({ history = [] }) {
  
  // Sort history newest first
  const sortedHistory = [...history].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const getStatusIcon = (status) => {
    switch (status) {
      case OrderStatusEnum.PENDING:
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case OrderStatusEnum.PROCESSING:
        return <PackageCheck className="h-4 w-4 text-blue-600" />;
      case OrderStatusEnum.SHIPPED:
        return <Truck className="h-4 w-4 text-purple-600" />;
      case OrderStatusEnum.DELIVERED:
        return <CheckCircle2 className="h-4 w-4 text-green-600" />;
      case OrderStatusEnum.CANCELLED:
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <HelpCircle className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusBulletColor = (status) => {
    switch (status) {
      case OrderStatusEnum.PENDING:
        return 'bg-yellow-50 border-yellow-250 ring-yellow-100';
      case OrderStatusEnum.PROCESSING:
        return 'bg-blue-50 border-blue-250 ring-blue-100';
      case OrderStatusEnum.SHIPPED:
        return 'bg-purple-50 border-purple-250 ring-purple-100';
      case OrderStatusEnum.DELIVERED:
        return 'bg-green-50 border-green-250 ring-green-100';
      case OrderStatusEnum.CANCELLED:
        return 'bg-red-50 border-red-250 ring-red-100';
      default:
        return 'bg-gray-50 border-gray-250 ring-gray-100';
    }
  };

  if (!history || history.length === 0) {
    return <div className="text-sm text-admin-text-secondary py-2">No timeline data available.</div>;
  }

  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {sortedHistory.map((item, itemIdx) => {
          const isLast = itemIdx === sortedHistory.length - 1;
          const formattedTime = new Date(item.timestamp).toLocaleString(undefined, {
            dateStyle: 'medium',
            timeStyle: 'short'
          });

          return (
            <li key={itemIdx}>
              <div className="relative pb-8">
                {/* Connector Line */}
                {!isLast && (
                  <span 
                    className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200" 
                    aria-hidden="true" 
                  />
                )}
                
                <div className="relative flex space-x-3">
                  {/* Status Indicator Icon Bubble */}
                  <div>
                    <span className={cn(
                      "h-8 w-8 rounded-full border flex items-center justify-center ring-4 ring-white",
                      getStatusBulletColor(item.status)
                    )}>
                      {getStatusIcon(item.status)}
                    </span>
                  </div>

                  {/* Log Text & Timing Info */}
                  <div className="flex-1 min-w-0 pt-1.5">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <p className="text-sm font-semibold text-admin-text-primary uppercase tracking-wide">
                          {item.status}
                        </p>
                        {item.comment && (
                          <p className="text-sm text-admin-text-secondary mt-1 bg-admin-bg/40 p-2.5 rounded-lg border border-admin-border/50 max-w-xl font-medium">
                            {item.comment}
                          </p>
                        )}
                      </div>
                      <div className="text-right whitespace-nowrap">
                        <time className="text-xs text-admin-text-disabled font-mono">
                          {formattedTime}
                        </time>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
