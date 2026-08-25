import React from 'react';
import { WeeklyProgressData } from '../../types/habit';
import { WEEK_COLORS } from '../../utils/dates';

interface WeeklySummaryProps {
  weeklyData: WeeklyProgressData[];
  selectedWeek: number | null;
  onSelectWeek: (weekNum: number | null) => void;
}

export const WeeklySummary: React.FC<WeeklySummaryProps> = ({
  weeklyData,
  selectedWeek,
  onSelectWeek,
}) => {
  return (
    <div 
      className="bg-theme-card border rounded-xl p-3 sm:p-4 transition-all duration-300"
      style={{
        borderColor: 'var(--theme-week5)',
        boxShadow: '0 0 15px var(--theme-week5)'
      }}
    >
      {/* Title */}
      <div className="flex items-center justify-between mb-2.5">
        <h2 
          className="text-sm sm:text-base font-bold uppercase tracking-[2px] font-display transition-colors drop-shadow-sm"
          style={{ color: 'var(--theme-week5)', textShadow: '0 0 10px var(--theme-week5)' }}
        >
          WEEKLY PROGRESS
        </h2>
        {selectedWeek && (
          <button
            onClick={() => onSelectWeek(null)}
            className="text-[10px] font-mono text-theme-primary hover:text-theme-accent underline"
          >
            Clear Selection
          </button>
        )}
      </div>

      {/* 5 Week Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3">
        {weeklyData.map((week) => {
          const isSelected = selectedWeek === week.weekNumber;
          const weekVar = `var(--theme-week${week.weekNumber + 1})`;

          return (
            <button
              key={week.weekNumber}
              disabled={!week.isActive}
              onClick={() => onSelectWeek(isSelected ? null : week.weekNumber)}
              className={`text-left p-2.5 rounded-lg border transition-all relative overflow-hidden group ${
                !week.isActive
                  ? 'bg-theme-surface border-theme-border opacity-40 cursor-not-allowed'
                  : isSelected
                  ? 'bg-theme-surfaceLight border-theme-accent/40 shadow-lg scale-[1.02]'
                  : 'bg-theme-cardElevated border-theme-borderLight hover:border-theme-border hover:bg-theme-cardHover'
              }`}
            >
              {/* Top Accent Line */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px]"
                style={{ backgroundColor: weekVar }}
              />

              <div className="flex items-center justify-between mb-1.5">
                <span
                  className="font-mono font-bold text-xs uppercase tracking-wider"
                  style={{ color: weekVar }}
                >
                  {week.weekLabel}
                </span>
                <span className="text-[10px] font-mono text-theme-muted">
                  {week.daysRange}
                </span>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="font-mono font-black text-lg text-theme-text">
                  {week.percentage}%
                </span>
                <span className="text-[10px] font-mono text-theme-muted">
                  {week.completedCount}/{week.totalPossible}
                </span>
              </div>

              {/* Mini progress bar */}
              <div className="w-full bg-theme-surfaceLight h-1.5 rounded-full mt-2 overflow-hidden border border-theme-borderLight">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${week.percentage}%`,
                    backgroundColor: weekVar,
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
