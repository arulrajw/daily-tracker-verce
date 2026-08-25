import React from 'react';
import { DailyProgressData, WeekGroup } from '../../types/habit';
import { WEEK_COLORS } from '../../utils/dates';

interface WeeklyProgressChartProps {
  dailyData: DailyProgressData[];
  weekGroups: WeekGroup[];
  selectedWeek: number | null;
  onSelectWeek: (weekNum: number | null) => void;
}

export const WeeklyProgressChart: React.FC<WeeklyProgressChartProps> = ({
  dailyData,
  weekGroups,
  selectedWeek,
  onSelectWeek,
}) => {
  return (
    <div className="bg-theme-card border border-theme-border rounded-xl p-4 sm:p-5 flex flex-col justify-between shadow-cardGlow h-full min-h-[160px]">
      {/* Week Header Labels row */}
      <div className="grid grid-cols-5 gap-1 sm:gap-2 mb-2">
        {weekGroups.map((group) => {
          const isSelected = selectedWeek === group.weekNumber;
          return (
            <button
              key={group.weekNumber}
              onClick={() => onSelectWeek(isSelected ? null : group.weekNumber)}
              className={`text-center py-0.5 rounded transition-all ${
                isSelected
                  ? 'bg-theme-cardElevated ring-1 ring-white/20'
                  : 'hover:bg-theme-cardElevated'
              }`}
            >
              <span
                className="text-[10px] sm:text-xs font-mono font-bold tracking-wider uppercase block text-theme-primary"
              >
                {group.weekLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Daily Bars Area grouped by 5 weeks */}
      <div className="grid grid-cols-5 gap-1.5 sm:gap-2 flex-1 items-end pt-1 pb-1">
        {weekGroups.map((group) => {
          const groupDays = dailyData.filter((d) => d.weekNumber === group.weekNumber);

          return (
            <div
              key={group.weekNumber}
              className="flex items-end justify-around h-24 sm:h-28 px-0.5 border-r last:border-r-0 border-theme-borderLight"
            >
              {groupDays.map((day) => {
                const heightPercent = Math.max(3, day.percentage);
                const hasValue = day.percentage > 0;
                const weekVar = `var(--theme-week${group.weekNumber + 1})`;

                return (
                  <div
                    key={day.dayNumber}
                    className="flex flex-col items-center flex-1 mx-[1px] h-full justify-end group relative cursor-pointer"
                  >
                    {/* Tooltip on hover */}
                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 hidden group-hover:flex flex-col items-center z-30 pointer-events-none">
                      <div className="bg-theme-card border border-theme-borderLight px-1.5 py-0.5 rounded text-[9px] font-mono text-theme-text whitespace-nowrap shadow-lg">
                        D{day.dayNumber}: {day.percentage}%
                      </div>
                    </div>

                    {/* Bar */}
                    <div
                      className={`w-full max-w-[10px] sm:max-w-[12px] rounded-t-sm transition-all duration-300 group-hover:brightness-125 ${
                        hasValue ? 'shadow-[0_0_8px_var(--theme-glow)]' : 'bg-theme-surfaceLight'
                      }`}
                      style={{
                        height: `${heightPercent}%`,
                        backgroundColor: hasValue ? weekVar : '',
                      }}
                    />

                    {/* Percentage label under bar */}
                    <span
                      className="text-[7px] sm:text-[8px] font-mono font-bold mt-1 group-hover:text-theme-text transition-colors"
                      style={{
                        color: hasValue ? 'var(--theme-text-primary)' : 'var(--theme-muted)',
                      }}
                    >
                      {day.percentage}%
                    </span>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};
