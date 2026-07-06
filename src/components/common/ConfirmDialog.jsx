import React from 'react';
import Modal from './Modal';
import { AlertTriangle, Trash2, ToggleRight } from 'lucide-react';
import { cn } from '../../utils/classNames';

const VARIANT_CONFIG = {
  danger: {
    icon: Trash2,
    iconBg: 'bg-admin-danger-bg',
    iconColor: 'text-admin-danger',
    confirmClass: 'bg-admin-danger hover:bg-admin-danger/90 text-white shadow',
  },
  warning: {
    icon: AlertTriangle,
    iconBg: 'bg-admin-warning-bg',
    iconColor: 'text-admin-warning',
    confirmClass: 'bg-admin-warning hover:bg-admin-warning/90 text-white shadow',
  },
  primary: {
    icon: ToggleRight,
    iconBg: 'bg-admin-brand-light',
    iconColor: 'text-admin-brand',
    confirmClass: 'bg-admin-brand hover:bg-admin-brand/90 text-white shadow',
  },
};

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'danger',
  isBlocked = false,
  blockedMessage = '',
}) {
  const cfg = VARIANT_CONFIG[variant] || VARIANT_CONFIG.danger;
  const Icon = cfg.icon;

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-sm">
      <div className="flex flex-col items-center text-center gap-4">
        {/* Icon badge */}
        <div className={cn('rounded-full p-3', cfg.iconBg)}>
          <Icon className={cn('h-6 w-6', cfg.iconColor)} />
        </div>

        {/* Title + message */}
        <div className="space-y-1.5 w-full">
          {title && (
            <h3 className="text-base font-bold text-admin-text-primary">{title}</h3>
          )}
          {isBlocked ? (
            <p className="text-sm text-admin-danger leading-relaxed font-medium bg-admin-danger-bg p-3 rounded-lg border border-admin-danger/20">
              {blockedMessage}
            </p>
          ) : (
            message && (
              <p className="text-sm text-admin-text-secondary leading-relaxed">{message}</p>
            )
          )}
        </div>

        {/* Actions */}
        <div className="flex w-full gap-3 pt-1">
          {isBlocked ? (
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-admin-border bg-admin-surface hover:bg-admin-bg text-admin-text-primary font-semibold text-sm h-10 transition-colors"
            >
              Close
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-lg border border-admin-border bg-admin-surface hover:bg-admin-bg text-admin-text-secondary font-semibold text-sm h-10 transition-colors"
              >
                {cancelText}
              </button>
              <button
                type="button"
                onClick={() => { onConfirm(); onClose(); }}
                className={cn('flex-1 rounded-lg font-semibold text-sm h-10 transition-colors', cfg.confirmClass)}
              >
                {confirmText}
              </button>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
}
