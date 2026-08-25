import React, { useRef, useEffect } from 'react';
import { Check, FileText } from 'lucide-react';
import {
  Habit,
  HabitCompletionMap,
  DayInfo,
  WeekGroup,
} from '../../types/habit';
import { DailyNotesMap } from '../../types/notes';
import { WEEK_COLORS } from '../../utils/dates';

interface HabitGridProps {
  habits: Habit[];
  days: DayInfo[];
  weekGroups: WeekGroup[];
  completions: HabitCompletionMap;
  notes?: DailyNotesMap;
  selectedWeek: number | null;
  simulatedTodayDay: number;
  hoveredHabitId: string | null;
  scrollRef?: React.RefObject<HTMLDivElement>;
  onScroll?: () => void;
  onHoverHabit: (habitId: string | null) => void;
  onToggleHabit: (habitId: string, dateKey: string) => void;
  onSelectToday: (dayNumber: number) => void;
  onOpenNoteModal: (dayNumber: number) => void;
}

export const HabitGrid: React.FC<HabitGridProps> = ({
  habits,
  days,
  weekGroups,
  completions,
  notes = {},
  selectedWeek,
  simulatedTodayDay,
  hoveredHabitId,
  scrollRef,
  onScroll,
  onHoverHabit,
  onToggleHabit,
  onSelectToday,
  onOpenNoteModal,
}) => {
  const horizontalScrollRef = useRef<HTMLDivElement>(null);
  const todayColRef = useRef<HTMLDivElement>(null);

  // Auto-scroll horizontally to today's date box on load or month change
  useEffect(() => {
    if (todayColRef.current && horizontalScrollRef.current) {
      const timer = setTimeout(() => {
        todayColRef.current?.scrollIntoView({
          behavior: 'smooth',
          inline: 'center',
          block: 'nearest',
        });
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [days, simulatedTodayDay]);

  return (
    <div className="bg-theme-card border border-theme-border rounded-xl flex flex-col shadow-cardGlow h-full overflow-hidden">
      {/* Scrollable Container */}
      <div
        ref={horizontalScrollRef}
        className="overflow-x-auto flex-1 scrollbar-thin"
      >
        <div className="min-w-fit flex flex-col h-full">
          {/* Top Row 1: Week Group Headers */}
          <div className="flex border-b border-theme-border bg-theme-cardHeader/95 sticky top-0 z-20">
            {weekGroups.map((group) => {
              const weekVar = `var(--theme-week${group.weekNumber})`;
              const isSelected = selectedWeek === group.weekNumber;
              const hasDays = group.days.length > 0;

              if (!hasDays) {
                return (
                  <div
                    key={group.weekNumber}
                    className="flex-1 min-w-[70px] text-center py-1.5 px-2 text-[10px] font-mono font-bold uppercase tracking-wider text-theme-muted border-r last:border-r-0 border-theme-border"
                  >
                    Week 5 (—)
                  </div>
                );
              }

              return (
                <div
                  key={group.weekNumber}
                  className={`text-center py-1 px-1 border-r last:border-r-0 border-theme-border transition-all flex items-center justify-center ${
                    isSelected ? 'bg-theme-surfaceLight' : 'bg-theme-surface'
                  }`}
                  style={{
                    width: `${group.days.length * 34}px`,
                    minWidth: `${group.days.length * 34}px`,
                  }}
                >
                  <span
                    className="text-[11px] font-mono font-black tracking-wider uppercase"
                    style={{ color: weekVar }}
                  >
                    {group.weekLabel}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Top Row 2: Day Names & Numbers */}
          <div className="flex border-b border-theme-border bg-theme-bgSecondary sticky top-[28px] z-10 min-h-[30px]">
            {days.map((day) => {
              const weekVar = `var(--theme-week${day.weekNumber})`;
              const isSimulatedToday = day.dayNumber === simulatedTodayDay;
              const dayHasNote = Boolean(notes[day.dateKey]?.text?.trim());

              return (
                <div
                  key={day.dateKey}
                  ref={isSimulatedToday ? todayColRef : null}
                  onClick={() => {
                    onSelectToday(day.dayNumber);
                    onOpenNoteModal(day.dayNumber);
                  }}
                  className={`w-[34px] min-w-[34px] flex flex-col items-center py-0.5 cursor-pointer transition-all border-r border-theme-border last:border-r-0 group/day relative ${
                    isSimulatedToday
                      ? 'bg-theme-primary/20 ring-1 ring-theme-primary z-10'
                      : 'hover:bg-theme-cardHover'
                  }`}
                  title={`${day.dayName}, Day ${day.dayNumber} ${dayHasNote ? '(Has Note)' : '(Click to open Daily Notes)'}`}
                >
                  <span className="text-[8px] font-mono font-semibold text-theme-muted uppercase">
                    {day.dayName}
                  </span>
                  <div className="flex items-center gap-0.5">
                    <span
                      className="text-[10px] font-mono font-bold"
                      style={{
                        color: isSimulatedToday ? 'var(--theme-text-primary)' : weekVar,
                      }}
                    >
                      {day.dayNumber}
                    </span>
                    {dayHasNote && (
                      <span className="w-1.5 h-1.5 rounded-full bg-theme-primary animate-pulse" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Habit Checkbox Rows - Vertically Synchronized */}
          <div
            ref={scrollRef}
            onScroll={onScroll}
            className="flex-1 divide-y divide-theme-borderLight overflow-y-auto scrollbar-thin"
          >
            {habits.map((habit) => {
              const isRowHovered = hoveredHabitId === habit.id;

              return (
                <div
                  key={habit.id}
                  onMouseEnter={() => onHoverHabit(habit.id)}
                  onMouseLeave={() => onHoverHabit(null)}
                  className={`flex items-center h-[38px] min-h-[38px] max-h-[38px] transition-colors ${
                    isRowHovered ? 'bg-theme-cardElevated' : 'hover:bg-theme-cardHover'
                  }`}
                >
                  {days.map((day) => {
                    const weekVar = `var(--theme-week${day.weekNumber})`;
                    const isChecked = completions[habit.id]?.[day.dateKey] === true;
                    const isSimulatedToday = day.dayNumber === simulatedTodayDay;

                    return (
                      <div
                        key={day.dateKey}
                        className={`w-[34px] min-w-[34px] h-[38px] flex items-center justify-center border-r border-theme-border last:border-r-0 ${
                          isSimulatedToday ? 'bg-theme-primary/10' : ''
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onToggleHabit(habit.id, day.dateKey)}
                          aria-label={`Toggle ${habit.name} for Day ${day.dayNumber}`}
                          className={`w-5 h-5 rounded flex items-center justify-center transition-all duration-150 transform active:scale-90 ${
                            isChecked
                              ? 'shadow-sm'
                              : 'bg-theme-surface border hover:border-theme-primary'
                          }`}
                          style={{
                            backgroundColor: isChecked ? weekVar : undefined,
                            borderColor: isChecked ? weekVar : 'var(--theme-border)',
                            boxShadow: isChecked ? `0 0 6px var(--theme-glow)` : undefined,
                          }}
                        >
                          {isChecked ? (
                            <Check
                              className="w-3.5 h-3.5 stroke-[3]"
                              style={{ color: 'var(--theme-surface)' }}
                            />
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-theme-border opacity-0 hover:opacity-100 transition-opacity" />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
