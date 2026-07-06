import React from 'react';
import { 
  Eye, 
  Power, 
  CheckCircle2, 
  XCircle, 
  ArrowUp, 
  ArrowDown, 
  ChevronsUpDown 
} from 'lucide-react';
import Badge from '../common/Badge';
import { cn } from '../../utils/classNames';

export default function UserTable({
  users = [],
  sortBy,
  sortDir,
  onSort,
  onView,
  onToggleActive
}) {

  // Initials generator for fallback avatars
  const getInitials = (first = '', last = '') => {
    return `${first.charAt(0).toUpperCase()}${last.charAt(0).toUpperCase()}`;
  };

  // Format joined date to relative time + hover exact date
  const formatJoinedDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    let relative = '';
    if (minutes < 60) {
      relative = minutes <= 1 ? 'Just now' : `${minutes} mins ago`;
    } else if (hours < 24) {
      relative = `${hours} hours ago`;
    } else if (days === 1) {
      relative = 'Yesterday';
    } else {
      relative = `${days} days ago`;
    }

    return (
      <span 
        title={date.toLocaleString()} 
        className="cursor-help border-b border-dotted border-admin-text-disabled text-xs text-admin-text-secondary"
      >
        {relative}
      </span>
    );
  };

  // Get color configurations for different user roles
  const getRoleBadgeClass = (role) => {
    switch (role.toUpperCase()) {
      case 'ADMIN':
        return 'bg-purple-50 text-purple-700 border-purple-200/50';
      case 'STAFF':
        return 'bg-blue-50 text-blue-700 border-blue-200/50';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200/50';
    }
  };

  // Clickable Header Helper
  const SortableHeader = ({ label, field }) => {
    const isActive = sortBy === field;
    return (
      <th 
        onClick={() => onSort(field)}
        className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider cursor-pointer hover:text-admin-text-primary select-none transition-colors"
      >
        <div className="flex items-center gap-1.5">
          <span>{label}</span>
          <span className="flex-shrink-0">
            {isActive ? (
              sortDir === 'asc' ? (
                <ArrowUp className="h-3 w-3 text-admin-brand" />
              ) : (
                <ArrowDown className="h-3 w-3 text-admin-brand" />
              )
            ) : (
              <ChevronsUpDown className="h-3 w-3 text-admin-text-disabled" />
            )}
          </span>
        </div>
      </th>
    );
  };

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-admin-border bg-admin-surface shadow-sm">
      <table className="min-w-full divide-y divide-admin-border table-auto">
        <thead className="bg-admin-bg/50">
          <tr>
            <SortableHeader label="User / Avatar" field="name" />
            <SortableHeader label="Email Address" field="email" />
            <th className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider">
              Phone Number
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider">
              Roles
            </th>
            <th className="px-6 py-3 text-center text-xs font-semibold text-admin-text-secondary uppercase tracking-wider w-24">
              Verified
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider">
              Status
            </th>
            <SortableHeader label="Joined" field="createdAt" />
            <th className="px-6 py-3 text-center text-xs font-semibold text-admin-text-secondary uppercase tracking-wider w-24">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-admin-border bg-white">
          {users.map((user) => (
            <tr key={user.id} className={cn("hover:bg-admin-bg/30 transition-colors", !user.isActive && "bg-gray-50/50")}>
              
              {/* User Avatar + Name */}
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full overflow-hidden border border-admin-border flex-shrink-0 bg-admin-bg flex items-center justify-center">
                    {user.profileImageUrl ? (
                      <img 
                        src={user.profileImageUrl} 
                        alt={`${user.firstName} ${user.lastName}`} 
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="font-semibold text-xs text-admin-brand bg-admin-brand-light h-full w-full flex items-center justify-center">
                        {getInitials(user.firstName, user.lastName)}
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-semibold text-admin-text-primary">
                    {user.firstName} {user.lastName}
                  </div>
                </div>
              </td>

              {/* Email */}
              <td className="px-6 py-4 whitespace-nowrap text-sm text-admin-text-primary font-medium">
                {user.email}
              </td>

              {/* Phone + Alternate */}
              <td className="px-6 py-4 whitespace-nowrap text-sm text-admin-text-secondary">
                <div>{user.phone || '—'}</div>
                {user.alternatePhone && (
                  <div className="text-xxs text-admin-text-disabled mt-0.5 font-medium">
                    Alt: {user.alternatePhone}
                  </div>
                )}
              </td>

              {/* Roles Badges */}
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {user.roles.map((role) => (
                    <Badge 
                      key={role} 
                      className={cn("text-xxs px-1.5 py-0.5", getRoleBadgeClass(role))}
                    >
                      {role}
                    </Badge>
                  ))}
                </div>
              </td>

              {/* Email Verified checkmark */}
              <td className="px-6 py-4 whitespace-nowrap text-center">
                <div className="inline-flex items-center justify-center">
                  {user.isEmailVerified ? (
                    <CheckCircle2 className="h-4.5 w-4.5 text-admin-success" />
                  ) : (
                    <XCircle className="h-4.5 w-4.5 text-admin-text-disabled" />
                  )}
                </div>
              </td>

              {/* Status Badge */}
              <td className="px-6 py-4 whitespace-nowrap">
                <Badge 
                  className={cn(
                    user.isActive 
                      ? "bg-admin-success-bg text-admin-success border-admin-success/15" 
                      : "bg-admin-danger-bg text-admin-danger border-admin-danger/15"
                  )}
                >
                  {user.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </td>

              {/* Joined relative */}
              <td className="px-6 py-4 whitespace-nowrap">
                {formatJoinedDate(user.createdAt)}
              </td>

              {/* Actions */}
              <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                <div className="inline-flex items-center justify-center gap-1.5">
                  {/* View drawer button */}
                  <button
                    type="button"
                    onClick={() => onView(user)}
                    title="View Profile Details"
                    className="p-1.5 rounded-lg text-admin-text-secondary hover:text-admin-text-primary hover:bg-admin-bg transition-colors focus:outline-none cursor-pointer"
                  >
                    <Eye className="h-4.5 w-4.5" />
                  </button>

                  {/* Toggle Active Button */}
                  <button
                    type="button"
                    onClick={() => onToggleActive(user)}
                    title={user.isActive ? 'Deactivate User' : 'Activate User'}
                    className={cn(
                      "p-1.5 rounded-lg transition-colors focus:outline-none cursor-pointer",
                      user.isActive 
                        ? "text-admin-text-secondary hover:text-admin-danger hover:bg-admin-danger-bg" 
                        : "text-admin-success hover:bg-admin-success-bg"
                    )}
                  >
                    <Power className="h-4.5 w-4.5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
