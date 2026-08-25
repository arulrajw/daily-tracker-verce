import React, { useState, useEffect } from 'react';
import { X, Trash2, Save, ArrowUpDown } from 'lucide-react';
import { Habit } from '../../types/habit';

interface EditHabitModalProps {
  isOpen: boolean;
  habit: Habit | null;
  totalHabitsCount: number;
  onClose: () => void;
  onUpdateHabit: (habitId: string, updated: Partial<Habit>) => void;
  onDeleteHabit: (habitId: string) => void;
}

const POPULAR_ICONS = [
  '💧', '🏃', '🍃', '🥗', '💊', '📖', '✍️', '🎯',
  '⚡', '🧹', '🙏', '⏱️', '💡', '✨', '⏰', '📝',
  '🍎', '🚶', '📴', '🌙', '🧘', '🏋️', '🎨', '🍵'
];

const CATEGORIES = [
  'Health', 'Fitness', 'Productivity', 'Mindfulness',
  'Growth', 'Discipline', 'Nutrition', 'Sleep', 'Lifestyle'
];

export const EditHabitModal: React.FC<EditHabitModalProps> = ({
  isOpen,
  habit,
  totalHabitsCount,
  onClose,
  onUpdateHabit,
  onDeleteHabit,
}) => {
  const [name, setName] = useState('');
  const [target, setTarget] = useState<number>(20);
  const [order, setOrder] = useState<number>(1);
  const [category, setCategory] = useState('Productivity');
  const [icon, setIcon] = useState('⚡');
  const [active, setActive] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (habit) {
      setName(habit.name);
      setTarget(habit.target || 20);
      setOrder(habit.order || 1);
      setCategory(habit.category || 'Productivity');
      setIcon(habit.icon || '⚡');
      setActive(habit.active);
      setShowDeleteConfirm(false);
      setError('');
    }
  }, [habit]);

  if (!isOpen || !habit) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter a habit name');
      return;
    }

    onUpdateHabit(habit.id, {
      name: name.trim(),
      target: Math.max(1, Math.min(31, target || 20)),
      order: Math.max(1, Math.min(totalHabitsCount, order || 1)),
      category,
      icon,
      active,
    });

    onClose();
  };

  const handleDelete = () => {
    onDeleteHabit(habit.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-theme-card border border-theme-borderLight rounded-xl shadow-2xl overflow-hidden">
        {/* Top Header */}
        <div className="bg-gradient-to-r from-purple-500/20 via-theme-primary/20 to-blue-500/20 px-6 py-4 border-b border-theme-borderLight flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-purple-500/20 text-purple-400">
              <span className="text-xl leading-none">{icon}</span>
            </div>
            <div>
              <h2 className="text-base font-bold text-theme-text uppercase tracking-wider">Edit Habit</h2>
              <p className="text-xs text-theme-textMuted">Update configuration, order position or delete habit</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-theme-textMuted hover:text-theme-text p-1 rounded-lg hover:bg-theme-cardHeader transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-5">
          {/* Habit Name */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-theme-textSecondary mb-1.5">
              Habit Name <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              className="w-full bg-theme-cardElevated border border-theme-borderLight focus:border-theme-primary rounded-lg px-3.5 py-2.5 text-sm text-theme-text focus:outline-none focus:ring-1 focus:ring-theme-primary font-sans"
            />
            {error && <p className="text-xs text-rose-400 mt-1">{error}</p>}
          </div>

          {/* Icon Selection */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-theme-textSecondary mb-1.5">
              Habit Icon
            </label>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
              {POPULAR_ICONS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setIcon(emoji)}
                  className={`w-9 h-9 flex-shrink-0 flex items-center justify-center text-lg rounded-lg border transition-all ${
                    icon === emoji
                      ? 'bg-theme-primary/20 border-theme-primary shadow-sm shadow-cyan-500/30 scale-110'
                      : 'bg-theme-cardElevated border-theme-borderLight hover:border-slate-500 opacity-70 hover:opacity-100'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {/* Position / S.No */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-theme-textSecondary mb-1.5 flex items-center gap-1">
                <ArrowUpDown className="w-3 h-3 text-theme-primary" />
                <span>S.No (Order)</span>
              </label>
              <input
                type="number"
                min="1"
                max={totalHabitsCount}
                value={order}
                onChange={(e) => setOrder(parseInt(e.target.value, 10) || 1)}
                className="w-full bg-theme-cardElevated border border-theme-borderLight focus:border-theme-primary rounded-lg px-3 py-2 text-sm text-theme-text focus:outline-none focus:ring-1 focus:ring-theme-primary font-mono"
              />
              <p className="text-[10px] text-theme-textMuted mt-0.5">1 to {totalHabitsCount}</p>
            </div>

            {/* Monthly Target Days */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-theme-textSecondary mb-1.5">
                Target Days
              </label>
              <input
                type="number"
                min="1"
                max="31"
                value={target}
                onChange={(e) => setTarget(parseInt(e.target.value, 10) || 1)}
                className="w-full bg-theme-cardElevated border border-theme-borderLight focus:border-theme-primary rounded-lg px-3 py-2 text-sm text-theme-text focus:outline-none focus:ring-1 focus:ring-theme-primary font-mono"
              />
              <p className="text-[10px] text-theme-textMuted mt-0.5">Monthly goal</p>
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-theme-textSecondary mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-theme-cardElevated border border-theme-borderLight focus:border-theme-primary rounded-lg px-2.5 py-2 text-xs text-theme-text focus:outline-none focus:ring-1 focus:ring-theme-primary"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat} className="bg-theme-card text-theme-text">
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Active Toggle */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-theme-cardElevated border border-theme-borderLight">
            <div>
              <p className="text-xs font-semibold text-theme-text uppercase tracking-wider">Active Status</p>
              <p className="text-[11px] text-theme-textMuted">Show in active tracker grid</p>
            </div>
            <button
              type="button"
              onClick={() => setActive(!active)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                active ? 'bg-theme-primary' : 'bg-theme-surfaceLight'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  active ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Danger zone / Delete */}
          {showDeleteConfirm ? (
            <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-lg flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-rose-400">Delete this habit?</p>
                <p className="text-[11px] text-theme-textMuted">This will remove all tracked data for it.</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-2.5 py-1 text-xs text-theme-textSecondary hover:text-theme-text bg-theme-cardElevated rounded border border-theme-borderLight"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  className="px-2.5 py-1 text-xs font-semibold text-theme-text bg-rose-600 hover:bg-rose-500 rounded"
                >
                  Confirm Delete
                </button>
              </div>
            </div>
          ) : (
            <div className="flex justify-between items-center pt-1">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(true)}
                className="text-xs font-semibold text-rose-400 hover:text-rose-300 flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-rose-500/10 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Delete Habit
              </button>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-theme-borderLight">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-theme-textSecondary hover:text-theme-text bg-theme-cardElevated hover:bg-theme-cardHeader border border-theme-borderLight rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold uppercase tracking-wider text-theme-text bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 rounded-lg transition-all shadow-md shadow-purple-600/25 flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
