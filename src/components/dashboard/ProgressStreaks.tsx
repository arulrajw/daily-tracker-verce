import React from 'react';
import { HabitStats } from '../../types/habit';

interface ProgressStreaksProps {
  stats: HabitStats[];
  hoveredHabitId: string | null;
  scrollRef?: React.RefObject<HTMLDivElement>;
  onScroll?: () => void;
  onHoverHabit: (habitId: string | null) => void;
}

export const ProgressStreaks: React.FC<ProgressStreaksProps> = ({
  stats,
  hoveredHabitId,
  scrollRef,
  onScroll,
  onHoverHabit,
}) => {
  return (
    <div className="bg-theme-card border border-theme-border rounded-xl flex flex-col shadow-cardGlow h-full overflow-hidden">
      {/* Fixed Header */}
      <div className="px-4 py-2 border-b border-theme-border bg-theme-cardHeader/90 flex flex-col justify-center min-h-[58px]">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-theme-text font-mono text-center">
          PROGRESS & STREAKS
        </h2>

        {/* Subheader Column Labels */}
        <div className="grid grid-cols-12 gap-1 mt-1 text-[9px] font-mono font-bold text-theme-textMuted uppercase tracking-wider">
          <span className="col-span-2 text-center">%</span>
          <span className="col-span-4 text-center">PROGRESS</span>
          <span className="col-span-3 text-center">COUNT</span>
          <span className="col-span-3 text-center">STREAK</span>
        </div>
      </div>

      {/* Rows - Synchronized Scroll */}
      <div
        ref={scrollRef}
        onScroll={onScroll}
        className="flex-1 divide-y divide-[#151c2c] overflow-y-auto scrollbar-thin"
      >
        {stats.map((habit) => {
          const isOverachieved = habit.goalPercentage >= 100;
          const cappedProgress = Math.min(100, Math.max(0, habit.goalPercentage));
          const isRowHovered = hoveredHabitId === habit.habitId;

          return (
            <div
              key={habit.habitId}
              onMouseEnter={() => onHoverHabit(habit.habitId)}
              onMouseLeave={() => onHoverHabit(null)}
              className={`grid grid-cols-12 gap-1 items-center px-2 h-[38px] min-h-[38px] max-h-[38px] transition-colors ${
                isRowHovered ? 'bg-theme-cardElevated' : 'hover:bg-theme-cardHover'
              }`}
            >
              {/* Percentage Column */}
              <div className="col-span-2 text-center">
                <span
                  className={`font-mono font-bold text-[11px] ${
                    isOverachieved ? 'text-amber-400' : 'text-theme-primary'
                  }`}
                >
                  {habit.goalPercentage}%
                </span>
              </div>

              {/* Progress Bar Column */}
              <div className="col-span-4 px-1">
                <div className="w-full bg-theme-cardElevated h-3.5 rounded-sm overflow-hidden p-[1px] border border-theme-borderLight">
                  <div
                    className={`h-full rounded-xs transition-all duration-500 ${
                      isOverachieved
                        ? 'bg-gradient-to-r from-amber-500 to-yellow-400 shadow-[0_0_8px_rgba(245,158,11,0.5)]'
                        : 'bg-gradient-to-r from-theme-primary to-theme-accent shadow-glowTheme'
                    }`}
                    style={{ width: `${cappedProgress}%` }}
                  />
                </div>
              </div>

              {/* Count Column (Completed / Target) */}
              <div className="col-span-3 text-center">
                <span className="font-mono text-[10px] text-theme-textSecondary font-semibold whitespace-nowrap">
                  {habit.completedCount} / {habit.target}
                </span>
              </div>

              {/* Streak Column */}
              <div className="col-span-3 flex items-center justify-center">
                <div
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold flex items-center justify-center min-w-[24px] ${
                    habit.currentStreak >= 5
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                      : habit.currentStreak > 0
                      ? 'bg-theme-cardElevated text-theme-text border border-theme-borderLight'
                      : 'text-slate-600'
                  }`}
                  title={`Current Streak: ${habit.currentStreak} days (Best: ${habit.bestStreak} days)`}
                >
                  {habit.currentStreak}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
