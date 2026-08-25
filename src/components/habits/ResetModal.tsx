import React from 'react';
import { RotateCcw, X, Trash2, CalendarX, Sparkles, AlertCircle } from 'lucide-react';
import { MONTH_NAMES } from '../../utils/dates';

interface ResetModalProps {
  isOpen: boolean;
  year: number;
  month: number;
  onClose: () => void;
  onResetMonth: () => void;
  onClearAll: () => void;
  onResetTemplate: () => void;
}

export const ResetModal: React.FC<ResetModalProps> = ({
  isOpen,
  year,
  month,
  onClose,
  onResetMonth,
  onClearAll,
  onResetTemplate,
}) => {
  if (!isOpen) return null;

  const currentMonthName = MONTH_NAMES[month - 1];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-theme-card border border-theme-borderLight rounded-xl shadow-2xl overflow-hidden">
        {/* Top Header bar */}
        <div className="bg-gradient-to-r from-purple-500/20 via-indigo-500/20 to-pink-500/20 px-6 py-4 border-b border-theme-borderLight flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-purple-500/20 text-purple-400">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-theme-text uppercase tracking-wider">Reset Progress</h2>
              <p className="text-xs text-theme-textMuted">Choose how you want to reset your data</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-theme-textMuted hover:text-theme-text p-1 rounded-lg hover:bg-theme-cardHeader transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4">
          <div className="bg-theme-cardElevated border border-theme-borderLight rounded-lg p-3 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-theme-primary flex-shrink-0 mt-0.5" />
            <p className="text-xs text-theme-textSecondary">
              Currently viewing <span className="font-bold text-theme-text">{currentMonthName} {year}</span>. Resetting will keep you on this month.
            </p>
          </div>

          {/* Option 1: Reset Current Month Only (Primary) */}
          <div className="border border-purple-500/30 bg-purple-500/5 rounded-xl p-4 space-y-2.5 hover:border-purple-500/60 transition-colors">
            <div className="flex items-center gap-2">
              <CalendarX className="w-4 h-4 text-purple-400" />
              <h3 className="text-sm font-bold text-theme-text">
                Clear {currentMonthName} {year} Progress
              </h3>
            </div>
            <p className="text-xs text-theme-textSecondary leading-relaxed">
              Clears all checked checkboxes for <span className="text-purple-300 font-semibold">{currentMonthName} {year}</span> back to 0%. Your habit list is preserved.
            </p>
            <button
              type="button"
              onClick={() => {
                onResetMonth();
                onClose();
              }}
              className="w-full mt-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-theme-text font-mono font-bold text-xs py-2 px-3 rounded-lg uppercase tracking-wider flex items-center justify-center gap-2 shadow-md shadow-purple-600/25 transition-all active:scale-[0.98]"
            >
              <CalendarX className="w-3.5 h-3.5" />
              Clear {currentMonthName} Data
            </button>
          </div>

          {/* Option 2: Clear All History */}
          <div className="border border-theme-borderLight bg-theme-cardElevated rounded-xl p-4 space-y-2.5 hover:border-slate-600 transition-colors">
            <div className="flex items-center gap-2">
              <Trash2 className="w-4 h-4 text-rose-400" />
              <h3 className="text-sm font-bold text-theme-text">Clear All Months Data</h3>
            </div>
            <p className="text-xs text-theme-textMuted leading-relaxed">
              Clears checkmarks across all months and years. Your custom habits list will remain intact.
            </p>
            <button
              type="button"
              onClick={() => {
                onClearAll();
                onClose();
              }}
              className="w-full mt-1 bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/40 hover:border-rose-500 font-mono font-bold text-xs py-2 px-3 rounded-lg uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear All Checkmarks
            </button>
          </div>

          {/* Option 3: Reset Habits Template */}
          <div className="border border-theme-borderLight bg-theme-cardElevated rounded-xl p-4 space-y-2.5 hover:border-slate-600 transition-colors">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-theme-primary" />
              <h3 className="text-sm font-bold text-theme-text">Restore 20 Default Habits</h3>
            </div>
            <p className="text-xs text-theme-textMuted leading-relaxed">
              Restores the default template list of 20 health, fitness, mindfulness, and productivity habits.
            </p>
            <button
              type="button"
              onClick={() => {
                onResetTemplate();
                onClose();
              }}
              className="w-full mt-1 bg-theme-primary/10 hover:bg-theme-primary/20 text-theme-primary border border-cyan-500/30 hover:border-theme-primary font-mono font-bold text-xs py-2 px-3 rounded-lg uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Restore Starter Template
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end p-4 border-t border-theme-borderLight bg-theme-bg">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-theme-textSecondary hover:text-theme-text bg-theme-cardElevated hover:bg-theme-cardHeader border border-theme-borderLight rounded-lg transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
