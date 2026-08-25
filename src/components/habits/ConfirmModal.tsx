import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  isDangerous?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDangerous = false,
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-theme-card border border-theme-borderLight rounded-xl shadow-2xl p-6 overflow-hidden">
        {/* Top glow accent */}
        <div className={`absolute top-0 left-0 right-0 h-1 ${isDangerous ? 'bg-rose-500' : 'bg-theme-primary'}`} />

        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${isDangerous ? 'bg-rose-500/10 text-rose-400' : 'bg-theme-primary/10 text-theme-primary'}`}>
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-theme-text tracking-wide">{title}</h3>
          </div>
          <button
            onClick={onCancel}
            className="text-theme-textMuted hover:text-theme-text p-1 rounded-md hover:bg-theme-cardHeader transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-theme-textSecondary mb-6 leading-relaxed">
          {message}
        </p>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-theme-textSecondary hover:text-theme-text bg-theme-cardElevated hover:bg-theme-cardHeader border border-theme-borderLight rounded-lg transition-colors"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider text-theme-text rounded-lg transition-all shadow-md ${
              isDangerous
                ? 'bg-rose-600 hover:bg-rose-500 shadow-rose-600/30'
                : 'bg-theme-primary hover:bg-theme-primary shadow-glowTheme'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};
