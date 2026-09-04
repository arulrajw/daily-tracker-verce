import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { DailyProgressData } from '../../types/habit';
import { useTranslation } from 'react-i18next';

interface DailyProgressChartProps {
  data: DailyProgressData[];
  onDayClick?: (dayNumber: number) => void;
}

// Custom Label renderer above points on the line chart matching reference image
const CustomizedDotLabel = (props: any) => {
  const { x, y, value } = props;
  if (value === undefined || value === null) return null;

  return (
    <text
      x={x}
      y={y - 8}
      fill={value > 0 ? 'var(--theme-primary)' : 'var(--theme-text-muted)'}
      fontSize={8}
      fontFamily="ui-monospace, monospace"
      fontWeight="bold"
      textAnchor="middle"
    >
      {value}%
    </text>
  );
};

// Custom Tooltip for dark analytics theme
const CustomTooltip = ({ active, payload }: any) => {
  const { t } = useTranslation();
  if (active && payload && payload.length) {
    const item: DailyProgressData = payload[0].payload;
    return (
      <div className="bg-theme-card border border-theme-borderLight p-3 rounded-lg shadow-xl text-xs font-mono">
        <div className="flex items-center justify-between gap-4 border-b border-theme-border pb-1.5 mb-1.5">
          <span className="font-bold text-theme-text uppercase tracking-wider">
            Day {item.dayNumber} ({item.dayName})
          </span>
          <span className="text-theme-primary font-bold">{item.percentage}%</span>
        </div>
        <div className="space-y-1 text-theme-textSecondary">
          <div className="flex justify-between gap-4">
            <span className="text-theme-textMuted">Date:</span>
            <span>{item.dateKey}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-theme-textMuted">Completed:</span>
            <span className="text-emerald-400 font-semibold">{item.completedCount} / {item.totalHabits}</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export const DailyProgressChart: React.FC<DailyProgressChartProps> = ({
  data,
  onDayClick,
}) => {
  const { t } = useTranslation();
  return (
    <div 
      className="bg-theme-card border rounded-xl p-4 sm:p-5 flex flex-col justify-between h-full min-h-[180px] transition-all duration-300"
      style={{
        borderColor: 'var(--theme-week2)',
        boxShadow: '0 0 15px var(--theme-week2)'
      }}
    >
      {/* Title */}
      <div className="flex items-center justify-between mb-2">
        <h2 
          className="text-sm sm:text-base font-bold uppercase tracking-[2px] font-display text-center w-full transition-colors drop-shadow-sm"
          style={{ color: 'var(--theme-week2)', textShadow: '0 0 10px var(--theme-week2)' }}
        >
          {t('dashboard.daily_progress')}
        </h2>
      </div>

      {/* Chart container */}
      <div className="w-full h-36 sm:h-40">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 16, right: 10, left: -25, bottom: 0 }}
            onClick={(state) => {
              if (state && state.activePayload && state.activePayload[0] && onDayClick) {
                onDayClick(state.activePayload[0].payload.dayNumber);
              }
            }}
          >
            <defs>
              <linearGradient id="dailyProgressGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--theme-primary)" stopOpacity={0.65} />
                <stop offset="60%" stopColor="var(--theme-primary)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--theme-primary)" stopOpacity={0.0} />
              </linearGradient>
              <filter id="glowLine" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            <CartesianGrid strokeDasharray="2 2" stroke="var(--theme-border)" vertical={false} />

            <XAxis
              dataKey="dayNumber"
              tickLine={false}
              axisLine={{ stroke: 'var(--theme-border)' }}
              tick={{ fill: 'var(--theme-muted)', fontSize: 9, fontFamily: 'ui-monospace' }}
              interval={0}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 50, 100]}
              tickLine={false}
              axisLine={false}
              tick={{ fill: 'var(--theme-muted)', fontSize: 9, fontFamily: 'ui-monospace' }}
              tickFormatter={(val) => `${val}%`}
            />

            <Tooltip content={<CustomTooltip />} />

            <Area
              type="monotone"
              dataKey="percentage"
              stroke="var(--theme-primary)"
              strokeWidth={2}
              fill="url(#dailyProgressGradient)"
              dot={{ r: 2.5, fill: 'var(--theme-primary)', strokeWidth: 1, stroke: 'var(--theme-surface)' }}
              activeDot={{ r: 5, fill: 'var(--theme-primary-light)', stroke: 'var(--theme-surface)', strokeWidth: 2 }}
              label={<CustomizedDotLabel />}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
