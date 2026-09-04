import React from 'react';
import { MonthOverviewStats } from '../../types/habit';
import { CustomDonut } from '../ui/CustomDonut';
import { useTranslation } from 'react-i18next';

interface DailyOverviewProps {
  stats: MonthOverviewStats;
}

export const DailyOverview: React.FC<DailyOverviewProps> = ({ stats }) => {
  const { t } = useTranslation();

  return (
    <div 
      className="bg-theme-card border rounded-xl p-4 sm:p-5 flex flex-col justify-between h-full min-h-[160px] transition-all duration-300"
      style={{
        borderColor: 'var(--theme-week3)',
        boxShadow: '0 0 15px var(--theme-week3)'
      }}
    >
      {/* Title */}
      <div className="flex items-center justify-between mb-2">
        <h2 
          className="text-sm sm:text-base font-bold uppercase tracking-[2px] font-display text-center w-full transition-colors drop-shadow-sm"
          style={{ color: 'var(--theme-week3)', textShadow: '0 0 10px var(--theme-week3)' }}
        >
          {t('dashboard.daily_overview')}
        </h2>
      </div>

      {/* Content: Left 3 Stat Badges & Right Donut */}
      <div className="flex items-center justify-between gap-3 sm:gap-4 my-auto">
        {/* Stat Badges Column */}
        <div className="flex flex-col gap-2 flex-1 max-w-[150px]">
          {/* DONE */}
          <div className="bg-theme-cardElevated border border-cyan-500/30 rounded-lg px-3 py-1.5 flex items-center justify-between shadow-sm">
            <span className="font-mono font-bold text-sm sm:text-base text-theme-primary">
              {stats.totalDoneCompletions}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-theme-textMuted font-mono">
              {t('dashboard.done')}
            </span>
          </div>

          {/* PENDING */}
          <div className="bg-theme-cardElevated border border-emerald-500/30 rounded-lg px-3 py-1.5 flex items-center justify-between shadow-sm">
            <span className="font-mono font-bold text-sm sm:text-base text-emerald-400">
              {stats.totalPendingCompletions}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-theme-textMuted font-mono">
              {t('dashboard.pending')}
            </span>
          </div>

          {/* GOAL */}
          <div className="bg-theme-cardElevated border border-slate-700/60 rounded-lg px-3 py-1.5 flex items-center justify-between shadow-sm">
            <span className="font-mono font-bold text-sm sm:text-base text-theme-text">
              {stats.totalGoalCapacity}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-theme-textMuted font-mono">
              {t('dashboard.goal')}
            </span>
          </div>
        </div>

        {/* Donut Chart */}
        <div className="flex items-center justify-center flex-shrink-0 pr-2">
          <CustomDonut
            percentage={stats.overallCompletionPercentage}
            size={105}
            strokeWidth={11}
            color="#10b981"
            glowColor="rgba(16, 185, 129, 0.45)"
            trackColor="#162032"
          />
        </div>
      </div>
    </div>
  );
};
