import React from 'react';
import { Star } from 'lucide-react';
import { HabitStats } from '../../types/habit';
import { useTranslation } from 'react-i18next';

interface TopHabitsProps {
  topHabits: HabitStats[];
}

export const TopHabits: React.FC<TopHabitsProps> = ({ topHabits }) => {
  const { t } = useTranslation();
  return (
    <div 
      className="bg-theme-card border rounded-xl p-4 sm:p-5 flex flex-col justify-between h-full min-h-[160px] transition-all duration-300"
      style={{
        borderColor: 'var(--theme-accent)',
        boxShadow: '0 0 15px var(--theme-accent)'
      }}
    >
      {/* Title with yellow stars */}
      <div className="flex items-center justify-center gap-1.5 mb-2">
        <Star 
          className="w-3.5 h-3.5 transition-colors" 
          style={{ fill: 'var(--theme-accent)', color: 'var(--theme-accent)' }} 
        />
        <h2 
          className="text-sm sm:text-base font-bold uppercase tracking-[2px] font-display transition-colors drop-shadow-sm"
          style={{ color: 'var(--theme-accent)', textShadow: '0 0 10px var(--theme-accent)' }}
        >
          {t('dashboard.top_5')}
        </h2>
        <Star 
          className="w-3.5 h-3.5 transition-colors" 
          style={{ fill: 'var(--theme-accent)', color: 'var(--theme-accent)' }} 
        />
      </div>

      {/* Top 5 list */}
      <div className="flex flex-col justify-around flex-1 space-y-1.5">
        {topHabits.map((habit, index) => {
          const isSuperAchiever = habit.goalPercentage >= 100;

          return (
            <div
              key={habit.habitId}
              className="flex items-center justify-between gap-2 text-xs py-0.5 border-b border-theme-border last:border-b-0"
            >
              {/* Number and Habit Name */}
              <div className="flex items-center gap-2 min-w-0 truncate">
                <span className="font-mono font-bold text-theme-textMuted text-[11px] w-3.5 flex-shrink-0">
                  {index + 1}
                </span>
                <span className="text-theme-text truncate font-medium text-[11px] sm:text-xs">
                  {habit.name}
                </span>
              </div>

              {/* Percentage */}
              <div className="flex-shrink-0">
                <span
                  className={`font-mono font-bold text-xs ${
                    isSuperAchiever ? 'text-amber-400' : 'text-theme-primary'
                  }`}
                >
                  {habit.goalPercentage}%
                </span>
              </div>
            </div>
          );
        })}

        {topHabits.length === 0 && (
          <div className="text-center py-4 text-xs text-theme-textMuted font-mono">
            {t('dashboard.no_habits', 'No habits active yet')}
          </div>
        )}
      </div>
    </div>
  );
};
