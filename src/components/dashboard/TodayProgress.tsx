import React from 'react';
import { CheckSquare } from 'lucide-react';
import { MonthOverviewStats } from '../../types/habit';
import { CustomDonut } from '../ui/CustomDonut';
import { useTranslation } from 'react-i18next';

interface TodayProgressProps {
  stats: MonthOverviewStats;
  todayDayNumber: number;
}

export const TodayProgress: React.FC<TodayProgressProps> = ({
  stats,
  todayDayNumber,
}) => {
  const { t } = useTranslation();
  return (
    <div 
      className="bg-theme-card border rounded-xl p-4 sm:p-5 flex flex-col justify-between h-full min-h-[160px] transition-all duration-300"
      style={{
        borderColor: 'var(--theme-week4)',
        boxShadow: '0 0 15px var(--theme-week4)'
      }}
    >
      {/* Title */}
      <div className="flex items-center gap-2 mb-2">
        <CheckSquare 
          className="w-3.5 h-3.5 transition-colors" 
          style={{ color: 'var(--theme-week4)' }}
        />
        <h2 
          className="text-sm sm:text-base font-bold uppercase tracking-[2px] font-display transition-colors drop-shadow-sm"
          style={{ color: 'var(--theme-week4)', textShadow: '0 0 10px var(--theme-week4)' }}
        >
          {t('dashboard.todays_progress')}
        </h2>
      </div>

      {/* Stats and Donut */}
      <div className="flex items-center justify-between gap-4 my-auto">
        {/* Numbers Column */}
        <div className="flex items-center gap-6">
          {/* COMPLETED */}
          <div className="flex flex-col">
            <span className="font-mono font-black text-2xl sm:text-3xl text-theme-text tracking-tight">
              {stats.todayCompletedCount}
            </span>
            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-theme-textMuted font-mono">
              {t('dashboard.completed')}
            </span>
          </div>

          {/* GOAL / TOTAL */}
          <div className="flex flex-col">
            <span className="font-mono font-black text-2xl sm:text-3xl text-theme-primary tracking-tight">
              {stats.todayTotalCount}
            </span>
            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-theme-textMuted font-mono">
              {t('dashboard.goal')}
            </span>
          </div>
        </div>

        {/* Donut Chart */}
        <div className="flex items-center justify-center flex-shrink-0">
          <CustomDonut
            percentage={stats.todayPercentage}
            size={90}
            strokeWidth={9}
            color="#00e5ff"
            glowColor="rgba(0, 229, 255, 0.45)"
            trackColor="#162032"
          />
        </div>
      </div>
    </div>
  );
};
