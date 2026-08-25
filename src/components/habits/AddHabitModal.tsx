import React, { useState } from 'react';
import { X, Plus, Sparkles } from 'lucide-react';
import { Habit } from '../../types/habit';

interface AddHabitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddHabit: (habit: Omit<Habit, 'id' | 'order'>) => void;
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

export const AddHabitModal: React.FC<AddHabitModalProps> = ({
  isOpen,
  onClose,
  onAddHabit,
}) => {
  const [name, setName] = useState('');
  const [target, setTarget] = useState<number>(20);
  const [category, setCategory] = useState('Productivity');
  const [icon, setIcon] = useState('⚡');
  const [active, setActive] = useState(true);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter a habit name');
      return;
    }

    onAddHabit({
      name: name.trim(),
      target: Math.max(1, Math.min(31, target || 20)),
      category,
      icon,
      active,
    });

    // Reset and close
    setName('');
    setTarget(20);
    setCategory('Productivity');
    setIcon('⚡');
    setActive(true);
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-theme-card border border-theme-borderLight rounded-xl shadow-2xl overflow-hidden">
        {/* Top Header bar with gradient */}
        <div className="bg-gradient-to-r from-theme-primary/20 via-purple-500/20 to-pink-500/20 px-6 py-4 border-b border-theme-borderLight flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-theme-primary/20 text-theme-primary">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-theme-text uppercase tracking-wider">Add New Habit</h2>
              <p className="text-xs text-theme-textMuted">Define your daily routine and monthly goal</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-theme-textMuted hover:text-theme-text p-1 rounded-lg hover:bg-theme-cardHeader transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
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
              placeholder="e.g. Read for 20 minutes, 10k steps, Meditate..."
              className="w-full bg-theme-cardElevated border border-theme-borderLight focus:border-theme-primary rounded-lg px-3.5 py-2.5 text-sm text-theme-text placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-theme-primary transition-colors"
              autoFocus
            />
            {error && <p className="text-xs text-rose-400 mt-1">{error}</p>}
          </div>

          {/* Icon Picker */}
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

          <div className="grid grid-cols-2 gap-4">
            {/* Monthly Target Days */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-theme-textSecondary mb-1.5">
                Monthly Target (Days)
              </label>
              <input
                type="number"
                min="1"
                max="31"
                value={target}
                onChange={(e) => setTarget(parseInt(e.target.value, 10) || 1)}
                className="w-full bg-theme-cardElevated border border-theme-borderLight focus:border-theme-primary rounded-lg px-3.5 py-2 text-sm text-theme-text focus:outline-none focus:ring-1 focus:ring-theme-primary font-mono"
              />
              <p className="text-[11px] text-theme-textMuted mt-1">Goal for the month (1-31)</p>
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-theme-textSecondary mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-theme-cardElevated border border-theme-borderLight focus:border-theme-primary rounded-lg px-3.5 py-2 text-sm text-theme-text focus:outline-none focus:ring-1 focus:ring-theme-primary"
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
              <p className="text-[11px] text-theme-textMuted">Include in daily tracking grid and charts</p>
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

          {/* Modal Actions */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-theme-borderLight">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-theme-textSecondary hover:text-theme-text bg-theme-cardElevated hover:bg-theme-cardHeader border border-theme-borderLight rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-theme-text bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-lg transition-all shadow-md shadow-cyan-500/25 flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Add Habit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
