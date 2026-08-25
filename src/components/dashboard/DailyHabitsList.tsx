import React from 'react';
import { Edit2, Plus, Sparkles, ChevronUp, ChevronDown } from 'lucide-react';
import { Habit } from '../../types/habit';

interface DailyHabitsListProps {
  habits: Habit[];
  hoveredHabitId: string | null;
  scrollRef?: React.RefObject<HTMLDivElement>;
  onScroll?: () => void;
  onHoverHabit: (habitId: string | null) => void;
  onOpenAddModal: () => void;
  onEditHabit: (habit: Habit) => void;
  onMoveUp: (habitId: string) => void;
  onMoveDown: (habitId: string) => void;
}

export const DailyHabitsList: React.FC<DailyHabitsListProps> = ({
  habits,
  hoveredHabitId,
  scrollRef,
  onScroll,
  onHoverHabit,
  onOpenAddModal,
  onEditHabit,
  onMoveUp,
  onMoveDown,
}) => {
  const activeCount = habits.filter((h) => h.active).length;
  const totalCount = habits.length;

  return (
    <div className="bg-theme-card border border-theme-border rounded-xl flex flex-col shadow-cardGlow h-full overflow-hidden">
      {/* Fixed Header */}
      <div className="px-4 py-3 border-b border-theme-border flex items-center justify-between bg-theme-cardHeader/90 min-h-[58px]">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-theme-text font-mono">
            DAILY HABITS
          </h2>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="font-mono font-bold text-xs text-theme-primary">
              {activeCount} / {totalCount}
            </span>
            <span className="text-[10px] text-theme-textMuted font-mono font-semibold">ACTIVE</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-theme-textMuted">
            GOAL
          </span>
          <button
            type="button"
            onClick={onOpenAddModal}
            className="p-1 rounded-md bg-theme-cardElevated hover:bg-theme-primary/20 text-theme-primary hover:text-theme-accent border border-theme-borderLight hover:border-theme-primary transition-all"
            title="Add Habit"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Habit List Rows - Synchronized Scroll */}
      <div
        ref={scrollRef}
        onScroll={onScroll}
        className="flex-1 divide-y divide-[#151c2c] overflow-y-auto scrollbar-thin"
      >
        {habits.map((habit, index) => {
          const isHovered = hoveredHabitId === habit.id;
          const isFirst = index === 0;
          const isLast = index === habits.length - 1;

          return (
            <div
              key={habit.id}
              onMouseEnter={() => onHoverHabit(habit.id)}
              onMouseLeave={() => onHoverHabit(null)}
              className={`flex items-center justify-between px-3 h-[38px] min-h-[38px] max-h-[38px] group transition-colors select-none ${
                isHovered ? 'bg-theme-cardElevated' : 'hover:bg-theme-cardHover'
              } ${!habit.active ? 'opacity-40 line-through' : ''}`}
            >
              {/* Left: Reorder Arrows + S.No + Icon + Name */}
              <div className="flex items-center gap-1.5 min-w-0 flex-1 pr-1">
                {/* Up / Down Move buttons */}
                <div className="flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity -ml-1 mr-0.5">
                  <button
                    type="button"
                    disabled={isFirst}
                    onClick={(e) => {
                      e.stopPropagation();
                      onMoveUp(habit.id);
                    }}
                    className={`p-0.5 text-theme-textMuted hover:text-theme-accent disabled:opacity-20 ${
                      isFirst ? 'cursor-not-allowed' : 'cursor-pointer'
                    }`}
                    title="Move Up"
                  >
                    <ChevronUp className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    disabled={isLast}
                    onClick={(e) => {
                      e.stopPropagation();
                      onMoveDown(habit.id);
                    }}
                    className={`p-0.5 text-theme-textMuted hover:text-theme-accent disabled:opacity-20 ${
                      isLast ? 'cursor-not-allowed' : 'cursor-pointer'
                    }`}
                    title="Move Down"
                  >
                    <ChevronDown className="w-3 h-3" />
                  </button>
                </div>

                {/* S.No Badge */}
                <span className="font-mono text-theme-textMuted text-[11px] font-bold w-4 flex-shrink-0 text-right">
                  {index + 1}
                </span>

                {/* Icon */}
                <span className="text-sm leading-none flex-shrink-0 cursor-pointer" onClick={() => onEditHabit(habit)}>
                  {habit.icon || '⚡'}
                </span>

                {/* Habit Name */}
                <span
                  onClick={() => onEditHabit(habit)}
                  className="text-xs text-theme-text truncate group-hover:text-theme-text transition-colors font-medium cursor-pointer flex-1"
                  title={`${habit.name} (Click to edit)`}
                >
                  {habit.name}
                </span>

                <button
                  type="button"
                  onClick={() => onEditHabit(habit)}
                  className="text-theme-textMuted hover:text-theme-primary opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded hover:bg-theme-cardHeader"
                  title="Edit Habit"
                >
                  <Edit2 className="w-3 h-3" />
                </button>
              </div>

              {/* Right: Goal Target Days */}
              <div className="flex-shrink-0 pl-1">
                <span className="font-mono font-bold text-xs text-theme-textSecondary bg-theme-cardElevated px-2 py-0.5 rounded border border-theme-borderLight">
                  {habit.target}
                </span>
              </div>
            </div>
          );
        })}

        {habits.length === 0 && (
          <div className="flex flex-col items-center justify-center p-8 text-center">
            <Sparkles className="w-8 h-8 text-slate-600 mb-2" />
            <p className="text-xs text-theme-textMuted font-mono">No habits created yet</p>
            <button
              onClick={onOpenAddModal}
              className="mt-3 px-3 py-1.5 text-xs font-semibold text-theme-primary bg-theme-primary/10 hover:bg-theme-primary/20 rounded-lg border border-cyan-500/30 transition-all"
            >
              + Create First Habit
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
