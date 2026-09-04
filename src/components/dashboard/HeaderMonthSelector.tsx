import React from 'react';
import { RotateCcw, Plus, ChevronDown, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { MONTH_NAMES } from '../../utils/dates';
import { useTheme } from '../../contexts/ThemeContext';
import { ALLOWED_YEARS } from '../../utils/storage';
import { THEMES } from '../../utils/themeManager';
import { useTranslation } from 'react-i18next';

interface HeaderMonthSelectorProps {
  year: number;
  month: number;
  onYearChange: (year: number) => void;
  onMonthChange: (month: number) => void;
  onReset: () => void;
  onOpenAddModal: () => void;
}

export const HeaderMonthSelector: React.FC<HeaderMonthSelectorProps> = ({
  year,
  month,
  onYearChange,
  onMonthChange,
  onReset,
  onOpenAddModal,
}) => {
  const { t } = useTranslation();
  const { activeTheme } = useTheme();
  const currentMonthName = MONTH_NAMES[month - 1];

  const now = new Date();
  const actualYear = now.getFullYear();
  const actualMonth = now.getMonth() + 1;
  const isActualCurrentMonth = year === actualYear && month === actualMonth;

  const handlePrevMonth = () => {
    if (month === 1) {
      if (year > ALLOWED_YEARS[0]) {
        onMonthChange(12);
        onYearChange(year - 1);
      }
    } else {
      onMonthChange(month - 1);
    }
  };

  const handleNextMonth = () => {
    if (month === 12) {
      if (year < ALLOWED_YEARS[ALLOWED_YEARS.length - 1]) {
        onMonthChange(1);
        onYearChange(year + 1);
      }
    } else {
      onMonthChange(month + 1);
    }
  };

  const handleJumpToToday = () => {
    onYearChange(actualYear);
    onMonthChange(actualMonth);
  };

  return (
    <div 
      className="bg-theme-card/90 backdrop-blur-md border rounded-xl p-4 sm:p-5 flex flex-col justify-between h-full min-h-[160px] relative overflow-hidden"
      style={{
        borderColor: 'var(--theme-week1)',
        boxShadow: '0 0 15px var(--theme-week1)'
      }}
    >
      {/* Background theme glow strip */}
      <div
        className="absolute top-0 left-0 right-0 h-1 transition-all duration-700"
        style={{
          background: 'linear-gradient(90deg, var(--theme-primary), var(--theme-accent), var(--theme-week1))',
        }}
      />

      {/* Title & Navigation Row */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex flex-col relative z-10 pl-1 mt-2 mb-4">
            <h1 
              className="text-4xl sm:text-[42px] leading-none font-black font-display tracking-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-colors"
              style={{ color: 'var(--theme-week1)', textShadow: '0 0 20px var(--theme-week1)' }}
            >
              {t(`months.${currentMonthName.toLowerCase()}`).toUpperCase()}
            </h1>
            <h2 
              className="text-3xl sm:text-4xl font-bold font-display opacity-90 transition-colors"
              style={{ color: 'var(--theme-week1)', textShadow: '0 0 10px var(--theme-week1)' }}
            >
              {year}
            </h2>
            {!isActualCurrentMonth && (
              <button
                type="button"
                onClick={handleJumpToToday}
                className="mt-2 w-fit px-2 py-0.5 rounded-md bg-theme-surfaceLight hover:brightness-110 text-theme-accent border border-theme-borderLight text-[10px] font-mono font-bold uppercase transition-all"
                title="Jump to today's active month"
              >
                Today
              </button>
            )}
          </div>
          
          {/* Subtitle & Season Theme Tag */}
          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
            <p className="text-[11px] font-semibold tracking-[2px] text-theme-muted uppercase font-mono">
              {t('dashboard.habit_tracker')}
            </p>
            <span
              className="text-[10px] font-mono px-2 py-0.5 rounded-full flex items-center gap-1 border transition-all bg-theme-primary/10 text-theme-primary border-theme-primary/30"
              title={activeTheme.description}
            >
              <span>{activeTheme.icon}</span>
              <span className="font-semibold">{activeTheme.name}</span>
            </span>
          </div>
        </div>

        {/* Quick Month Switcher Arrows */}
        <div className="flex items-center gap-1 bg-theme-cardElevated border border-theme-borderLight rounded-lg p-0.5">
          <button
            type="button"
            onClick={handlePrevMonth}
            className="p-1 rounded hover:brightness-110 text-theme-textSecondary hover:text-theme-primary transition-all"
            title="Previous Month"
            aria-label="Previous Month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            className="p-1 rounded hover:brightness-110 text-theme-textSecondary hover:text-theme-primary transition-all"
            title="Next Month"
            aria-label="Next Month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Year and Month Controls Grid */}
      <div className="grid grid-cols-2 gap-2.5 my-3">
        {/* YEAR selector (2026 to 2028) */}
        <div className="bg-theme-cardElevated border border-theme-borderLight rounded-lg px-2.5 py-1.5 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-theme-textMuted font-mono">
            {t('dashboard.year')}
          </span>
          <div className="relative">
            <select
              value={year}
              onChange={(e) => onYearChange(parseInt(e.target.value, 10))}
              aria-label="Select year"
              className="appearance-none bg-transparent text-xs font-mono font-bold text-theme-text focus:outline-none cursor-pointer pr-4 text-right"
            >
              {ALLOWED_YEARS.map((y) => (
                <option key={y} value={y} className="bg-theme-card text-theme-text">
                  {y}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3 h-3 text-theme-textMuted absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* MONTH selector */}
        <div className="bg-theme-cardElevated border border-theme-borderLight rounded-lg px-2.5 py-1.5 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-theme-textMuted font-mono">
            {t('dashboard.month')}
          </span>
          <div className="relative">
            <select
              value={month}
              onChange={(e) => onMonthChange(parseInt(e.target.value, 10))}
              aria-label="Select month"
              className="appearance-none bg-transparent text-xs font-semibold text-theme-text focus:outline-none cursor-pointer pr-4 text-right"
            >
              {MONTH_NAMES.map((name, idx) => {
                const themeForMonth = THEMES[idx];
                return (
                  <option 
                    key={name} 
                    value={idx + 1} 
                    className="bg-theme-card"
                    style={{ color: themeForMonth ? themeForMonth.colors.accent : 'var(--theme-text-primary)' }}
                  >
                    {t(`months.${name.toLowerCase()}`)}
                  </option>
                );
              })}
            </select>
            <ChevronDown className="w-3 h-3 text-theme-muted absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onReset}
          className="w-full bg-theme-cardElevated hover:bg-theme-cardHover border border-theme-borderLight hover:border-theme-border text-theme-text font-mono font-bold text-xs py-2 px-3 rounded-lg uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
        >
          <RotateCcw className="w-3 h-3 text-theme-textMuted" />
          <span>{t('dashboard.reset')}</span>
        </button>

        <button
          type="button"
          onClick={onOpenAddModal}
          className="w-full bg-theme-cardElevated hover:bg-theme-primary/10 text-theme-primary hover:text-theme-accent border border-theme-primary/40 hover:border-theme-primary font-mono font-bold text-xs py-2 px-3 rounded-lg uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{t('dashboard.habit', 'HABIT')}</span>
        </button>
      </div>
    </div>
  );
};
