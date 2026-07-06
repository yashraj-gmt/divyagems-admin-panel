import React, { useState } from 'react';
import { 
  X, 
  Copy, 
  Check, 
  Mail, 
  Phone, 
  Calendar, 
  Shield, 
  Power 
} from 'lucide-react';
import Badge from '../common/Badge';
import { cn } from '../../utils/classNames';
import useToast from '../../hooks/useToast';

export default function UserDetailDrawer({
  isOpen,
  onClose,
  user,
  onToggleActive
}) {
  const { addToast } = useToast();
  const [copied, setCopied] = useState(false);

  if (!isOpen || !user) return null;

  const getInitials = (first = '', last = '') => {
    return `${first.charAt(0).toUpperCase()}${last.charAt(0).toUpperCase()}`;
  };

  const handleCopyId = () => {
    navigator.clipboard.writeText(user.id);
    setCopied(true);
    addToast('User ID copied to clipboard', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const getRoleBadgeClass = (role) => {
    switch (role.toUpperCase()) {
      case 'ADMIN':
        return 'bg-purple-100 text-purple-800 border-purple-250';
      case 'STAFF':
        return 'bg-blue-100 text-blue-800 border-blue-250';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-250';
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop overlay */}
      <div 
        className="absolute inset-0 bg-black/45 backdrop-blur-xs transition-opacity duration-300 animate-in fade-in" 
        onClick={onClose} 
      />

      {/* Slide-out Drawer Panel */}
      <div className="absolute inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl flex flex-col border-l border-admin-border animate-in slide-in-from-right duration-300">
        
        {/* Drawer Header */}
        <div className="relative px-6 py-6 border-b border-admin-border bg-gray-50/50 flex flex-col items-center text-center">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-admin-text-secondary hover:text-admin-text-primary p-1.5 rounded-lg hover:bg-admin-bg transition-colors focus:outline-none"
            title="Close details"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Large Avatar */}
          <div className="h-20 w-20 rounded-full border border-admin-border overflow-hidden bg-admin-bg flex items-center justify-center shadow-inner mt-4 mb-3">
            {user.profileImageUrl ? (
              <img 
                src={user.profileImageUrl} 
                alt={`${user.firstName} ${user.lastName}`} 
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="font-bold text-2xl text-admin-brand bg-admin-brand-light h-full w-full flex items-center justify-center">
                {getInitials(user.firstName, user.lastName)}
              </span>
            )}
          </div>

          {/* Name & Primary Email Header */}
          <h2 className="text-xl font-bold text-admin-text-primary">
            {user.firstName} {user.lastName}
          </h2>
          <div className="flex items-center gap-1.5 text-sm text-admin-text-secondary mt-1">
            <Mail className="h-3.5 w-3.5 text-admin-text-disabled" />
            <span className="font-medium">{user.email}</span>
          </div>
        </div>

        {/* Drawer Scrollable Body Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* SECTION 1: CONTACT INFO BLOCK */}
          <div className="space-y-3 bg-gray-50/50 p-4 rounded-xl border border-admin-border/50">
            <h3 className="text-xs font-bold text-admin-text-secondary uppercase tracking-wider flex items-center gap-1.5 border-b border-admin-border/50 pb-1.5">
              <Phone className="h-3.5 w-3.5" />
              <span>Contact Information</span>
            </h3>
            
            <div className="space-y-2.5">
              <div>
                <span className="block text-xxs font-semibold text-admin-text-disabled uppercase">Primary Phone</span>
                <span className="text-sm font-semibold text-admin-text-primary">{user.phone || '—'}</span>
              </div>
              
              {user.alternatePhone && (
                <div>
                  <span className="block text-xxs font-semibold text-admin-text-disabled uppercase">Alternate Phone</span>
                  <span className="text-sm font-semibold text-admin-text-primary">{user.alternatePhone}</span>
                </div>
              )}
            </div>
          </div>

          {/* SECTION 2: ACCOUNT INFO BLOCK */}
          <div className="space-y-3 bg-gray-50/50 p-4 rounded-xl border border-admin-border/50">
            <h3 className="text-xs font-bold text-admin-text-secondary uppercase tracking-wider flex items-center gap-1.5 border-b border-admin-border/50 pb-1.5">
              <Shield className="h-3.5 w-3.5" />
              <span>Account Credentials & Setup</span>
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {/* Account ID with copy code */}
              <div className="col-span-2">
                <span className="block text-xxs font-semibold text-admin-text-disabled uppercase">User ID</span>
                <div className="flex items-center gap-1.5 mt-1">
                  <code className="text-xs font-mono text-admin-text-primary bg-admin-bg px-2 py-1 rounded border border-admin-border/80">
                    {user.id}
                  </code>
                  <button
                    onClick={handleCopyId}
                    className="p-1 rounded text-admin-text-secondary hover:text-admin-text-primary hover:bg-admin-bg transition-colors"
                    title="Copy User ID"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-admin-success" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Roles Badge List */}
              <div>
                <span className="block text-xxs font-semibold text-admin-text-disabled uppercase mb-1">User Roles</span>
                <div className="flex flex-wrap gap-1">
                  {user.roles.map(role => (
                    <Badge key={role} className={cn("text-xxs px-2 py-0.5 font-bold", getRoleBadgeClass(role))}>
                      {role}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Email Verified Toggle */}
              <div>
                <span className="block text-xxs font-semibold text-admin-text-disabled uppercase mb-1">Email Verification</span>
                <Badge className={cn(
                  user.isEmailVerified 
                    ? "bg-admin-success-bg text-admin-success border-admin-success/15" 
                    : "bg-admin-danger-bg text-admin-danger border-admin-danger/15"
                )}>
                  {user.isEmailVerified ? 'Verified' : 'Unverified'}
                </Badge>
              </div>

              {/* Active Status Badge */}
              <div>
                <span className="block text-xxs font-semibold text-admin-text-disabled uppercase mb-1">Status</span>
                <Badge className={cn(
                  user.isActive 
                    ? "bg-admin-success-bg text-admin-success border-admin-success/15" 
                    : "bg-admin-danger-bg text-admin-danger border-admin-danger/15"
                )}>
                  {user.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </div>

              {/* Joined Date */}
              <div>
                <span className="block text-xxs font-semibold text-admin-text-disabled uppercase mb-1">Joined Date</span>
                <div className="flex items-center gap-1 text-xs text-admin-text-primary font-semibold">
                  <Calendar className="h-3.5 w-3.5 text-admin-text-disabled" />
                  <span>{new Date(user.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Drawer Sticky Footer Action Button */}
        <div className="p-6 border-t border-admin-border bg-gray-50/70">
          <button
            type="button"
            onClick={() => onToggleActive(user)}
            className={cn(
              "w-full inline-flex items-center justify-center gap-2 rounded-lg font-bold text-sm h-11 shadow transition-colors cursor-pointer",
              user.isActive 
                ? "border border-admin-danger/35 hover:bg-admin-danger-bg text-admin-danger" 
                : "bg-admin-brand hover:bg-admin-brand/90 text-white"
            )}
          >
            <Power className="h-4 w-4" />
            <span>{user.isActive ? 'Deactivate User Account' : 'Activate User Account'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
