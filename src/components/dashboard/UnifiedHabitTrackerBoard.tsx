import React, { useRef, useEffect, useState } from 'react';
import {
  Plus,
  Edit2,
  ChevronUp,
  ChevronDown,
  Check,
  Sparkles,
  FileText,
  GripVertical,
} from 'lucide-react';
import {
  Habit,
  HabitCompletionMap,
  DayInfo,
  WeekGroup,
  HabitStats,
} from '../../types/habit';
import { DailyNotesMap } from '../../types/notes';
import { WEEK_COLORS } from '../../utils/dates';

interface UnifiedHabitTrackerBoardProps {
  habits: Habit[];
  days: DayInfo[];
  weekGroups: WeekGroup[];
  completions: HabitCompletionMap;
  notes?: DailyNotesMap;
  habitStats: HabitStats[];
  selectedWeek: number | null;
  simulatedTodayDay: number;
  onToggleHabit: (habitId: string, dateKey: string) => void;
  onSelectToday: (dayNumber: number) => void;
  onOpenNoteModal: (dayNumber: number) => void;
  onOpenAddModal: () => void;
  onEditHabit: (habit: Habit) => void;
  onMoveUp: (habitId: string) => void;
  onMoveDown: (habitId: string) => void;
  onReorder?: (draggedId: string, dropId: string) => void;
}

export const UnifiedHabitTrackerBoard: React.FC<UnifiedHabitTrackerBoardProps> = ({
  habits,
  days,
  weekGroups,
  completions,
  notes = {},
  habitStats,
  selectedWeek,
  simulatedTodayDay,
  onToggleHabit,
  onSelectToday,
  onOpenNoteModal,
  onOpenAddModal,
  onEditHabit,
  onMoveUp,
  onMoveDown,
  onReorder,
}) => {
  const [hoveredHabitId, setHoveredHabitId] = useState<string | null>(null);
  const [draggedHabitId, setDraggedHabitId] = useState<string | null>(null);

  // Horizontal scroll container & Today column reference for auto-scroll
  const horizontalGridRef = useRef<HTMLDivElement>(null);
  const todayColumnRef = useRef<HTMLDivElement>(null);

  // Auto-scroll horizontally to today's date box on mount or when month/today changes
  useEffect(() => {
    if (todayColumnRef.current && horizontalGridRef.current) {
      const timer = setTimeout(() => {
        todayColumnRef.current?.scrollIntoView({
          behavior: 'smooth',
          inline: 'center',
          block: 'nearest',
        });
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [days, simulatedTodayDay]);

  const activeCount = habits.filter((h) => h.active).length;
  const totalCount = habits.length;

  return (
    <div 
      className="bg-[rgba(0,0,0,0.28)] backdrop-blur-lg border rounded-xl overflow-hidden flex flex-col max-h-[750px] relative transition-all duration-300"
      style={{
        borderColor: 'var(--theme-highlight)',
        boxShadow: '0 0 15px var(--theme-highlight)'
      }}
    >
      {/* Scrollable Master Table Container */}
      <div className="overflow-x-auto overflow-y-auto flex-1 scrollbar-thin">
        <div className="min-w-fit flex flex-col">

          {/* ========================================================================= */}
          {/* MASTER HEADER ROW (Sticky Top)                                            */}
          {/* ========================================================================= */}
          <div className="flex border-b border-theme-border bg-theme-cardHeader/95 backdrop-blur-md sticky top-0 z-30 min-h-[58px]">
            
            {/* 1. LEFT HEADER: DAILY HABITS (Width: 310px) */}
            <div className="w-[310px] min-w-[310px] max-w-[310px] px-3.5 py-2.5 flex items-center justify-between border-r border-theme-border bg-theme-cardHeader flex-shrink-0">
              <div>
                <h2 
                  className="text-sm sm:text-base font-bold uppercase tracking-[2px] font-display transition-colors drop-shadow-sm"
                  style={{ color: 'var(--theme-highlight)', textShadow: '0 0 10px var(--theme-highlight)' }}
                >
                  DAILY HABITS
                </h2>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="font-display font-extrabold text-xs text-theme-accent">
                    {activeCount} / {totalCount}
                  </span>
                  <span className="text-[11px] text-theme-muted font-mono font-semibold tracking-[1px]">ACTIVE</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[1px] text-theme-muted">
                  GOAL
                </span>
                <button
                  type="button"
                  onClick={onOpenAddModal}
                  className="p-1 rounded-md bg-theme-accent hover:bg-theme-highlight text-white border border-transparent transition-all"
                  title="Add New Habit"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 2. CENTER HEADER: WEEKS & DAYS CALENDAR (Scrolls horizontally with grid) */}
            <div className="flex flex-col flex-1 min-w-fit">
              {/* Sub-header 1: Week Group Banners */}
              <div className="flex border-b border-theme-border bg-theme-cardHeader">
                {weekGroups.map((group) => {
                  const color = WEEK_COLORS[group.weekColor];
                  const isSelected = selectedWeek === group.weekNumber;
                  const hasDays = group.days.length > 0;

                  if (!hasDays) {
                    return (
                      <div
                        key={group.weekNumber}
                        className="flex-1 min-w-[70px] text-center py-1 px-1 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-600 border-r last:border-r-0 border-theme-border"
                      >
                        Week 5 (—)
                      </div>
                    );
                  }

                  return (
                    <div
                      key={group.weekNumber}
                      className={`text-center py-1 px-1 border-r last:border-r-0 border-theme-border transition-all flex items-center justify-center ${
                        isSelected ? 'bg-theme-primary/25' : 'bg-theme-primary/10'
                      }`}
                      style={{
                        width: `${group.days.length * 34}px`,
                        minWidth: `${group.days.length * 34}px`,
                      }}
                    >
                      <span
                        className={`text-[11px] font-mono font-bold tracking-[1px] uppercase ${
                          group.weekNumber === 1 ? 'text-theme-week1' :
                          group.weekNumber === 2 ? 'text-theme-week2' :
                          group.weekNumber === 3 ? 'text-theme-week3' :
                          group.weekNumber === 4 ? 'text-theme-week4' :
                          'text-theme-week5'
                        }`}
                      >
                        {group.weekLabel}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Sub-header 2: Day Names & Numbers */}
              <div className="flex bg-theme-bgSecondary flex-1">
                {days.map((day) => {
                  const weekColor = WEEK_COLORS[`week${day.weekNumber}` as keyof typeof WEEK_COLORS];
                  const isSimulatedToday = day.dayNumber === simulatedTodayDay;
                  const dayHasNote = Boolean(notes[day.dateKey]?.text?.trim());

                  return (
                    <div
                      key={day.dateKey}
                      ref={isSimulatedToday ? todayColumnRef : null}
                      onClick={() => {
                        onSelectToday(day.dayNumber);
                        onOpenNoteModal(day.dayNumber);
                      }}
                      className={`w-[34px] min-w-[34px] flex flex-col items-center justify-center py-0.5 cursor-pointer transition-all border-r border-theme-border last:border-r-0 relative group/day ${
                        isSimulatedToday
                          ? 'bg-theme-primary/20 ring-1 ring-theme-primary z-10'
                          : 'hover:bg-theme-cardHover'
                      }`}
                      title={`${day.dayName}, Day ${day.dayNumber} ${dayHasNote ? '(Has Note)' : '(Click to open Daily Notes)'}`}
                    >
                      <span className="text-[10px] font-mono font-bold text-theme-heading uppercase leading-none">
                        {day.dayName}
                      </span>
                      <div className="flex items-center gap-0.5 mt-0.5">
                        <span
                          className={`text-sm font-display font-bold leading-none ${
                            isSimulatedToday ? 'text-white drop-shadow-[0_0_8px_var(--theme-accent)]' : 'text-theme-accent'
                          }`}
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
            </div>

            {/* 3. RIGHT HEADER: PROGRESS & STREAKS (Width: 280px) */}
            <div className="w-[280px] min-w-[280px] max-w-[280px] px-3 py-2 flex flex-col justify-center border-l border-theme-border bg-theme-cardHeader flex-shrink-0">
              <h2 className="text-sm sm:text-base font-bold uppercase tracking-[2px] text-theme-accent font-display text-center">
                PROGRESS & STREAKS
              </h2>

              <div className="grid grid-cols-12 gap-1 mt-1 text-[11px] font-mono font-semibold text-theme-muted uppercase tracking-[1px]">
                <span className="col-span-2 text-center">%</span>
                <span className="col-span-4 text-center">PROGRESS</span>
                <span className="col-span-3 text-center">COUNT</span>
                <span className="col-span-3 text-center">STREAK</span>
              </div>
            </div>

          </div>

          {/* ========================================================================= */}
          {/* MASTER ROWS: CONTINUOUS LEFT + GRID + RIGHT ACROSS EACH HABIT             */}
          {/* ========================================================================= */}
          <div className="divide-y divide-[#151c2c]">
            {habits.map((habit, index) => {
              const isHovered = hoveredHabitId === habit.id;
              const isFirst = index === 0;
              const isLast = index === habits.length - 1;
              const stats = habitStats.find((s) => s.habitId === habit.id);

              const goalPercentage = stats?.goalPercentage || 0;
              const completedCount = stats?.completedCount || 0;
              const currentStreak = stats?.currentStreak || 0;
              const isOverachieved = goalPercentage >= 100;
              const cappedProgress = Math.min(100, Math.max(0, goalPercentage));

              return (
                <div
                  key={habit.id}
                  draggable
                  onDragStart={(e) => {
                    setDraggedHabitId(habit.id);
                    e.dataTransfer.effectAllowed = 'move';
                    // Optional: set a drag image or transparent ghost
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.dataTransfer.dropEffect = 'move';
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (draggedHabitId && draggedHabitId !== habit.id && onReorder) {
                      onReorder(draggedHabitId, habit.id);
                    }
                    setDraggedHabitId(null);
                  }}
                  onDragEnd={() => setDraggedHabitId(null)}
                  onMouseEnter={() => setHoveredHabitId(habit.id)}
                  onMouseLeave={() => setHoveredHabitId(null)}
                  className={`flex items-center h-[38px] min-h-[38px] max-h-[38px] transition-colors ${
                    isHovered ? 'bg-theme-cardElevated' : 'hover:bg-theme-cardHover'
                  } ${!habit.active ? 'opacity-40' : ''} ${
                    draggedHabitId === habit.id ? 'opacity-20 bg-theme-primary/20' : ''
                  }`}
                >
                  
                  {/* 1. LEFT PANE: HABIT INFO (Width: 310px, Sticky Left) */}
                  <div className="w-[310px] min-w-[310px] max-w-[310px] h-[38px] px-3 flex items-center justify-between border-r border-theme-border flex-shrink-0 group select-none">
                    <div className="flex items-center gap-1.5 min-w-0 flex-1 pr-1">
                      {/* Drag Handle on hover */}
                      <div className="flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity -ml-1 mr-0.5 cursor-grab active:cursor-grabbing text-theme-textMuted hover:text-theme-accent">
                        <GripVertical className="w-4 h-4" />
                      </div>

                      {/* S.No Badge */}
                      <span className="font-mono text-theme-textMuted text-[11px] font-bold w-4 flex-shrink-0 text-right">
                        {index + 1}
                      </span>

                      {/* Emoji Icon */}
                      <span
                        className="text-sm leading-none flex-shrink-0 cursor-pointer"
                        onClick={() => onEditHabit(habit)}
                      >
                        {habit.icon || '⚡'}
                      </span>

                      {/* Habit Name */}
                      <span
                        onClick={() => onEditHabit(habit)}
                        className={`text-xs text-theme-text group-hover:text-theme-accent transition-colors font-sans font-medium cursor-pointer flex-1 ${
                          !habit.active ? 'line-through text-theme-muted' : ''
                        }`}
                        title={`${habit.name} (Click to edit)`}
                      >
                        {habit.name}
                      </span>

                      {/* Edit Action */}
                      <button
                        type="button"
                        onClick={() => onEditHabit(habit)}
                        className="text-theme-textMuted hover:text-theme-primary opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded hover:bg-theme-cardHeader"
                        title="Edit Habit"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Target Days Badge */}
                    <div className="flex-shrink-0 pl-1">
                      <span className="font-display font-extrabold text-xs text-theme-accent bg-theme-surfaceLight px-2 py-0.5 rounded border border-theme-borderLight">
                        {habit.target}
                      </span>
                    </div>
                  </div>

                  {/* 2. CENTER PANE: 31 CHECKBOXES (Scrollable with days) */}
                  <div className="flex items-center flex-1 min-w-fit">
                    {days.map((day) => {
                      const isChecked = Boolean(completions[habit.id]?.[day.dateKey]);
                      const weekColor = WEEK_COLORS[`week${day.weekNumber}` as keyof typeof WEEK_COLORS];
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
                            className={`w-5 h-5 rounded flex items-center justify-center transition-all duration-150 transform active:scale-90 border ${
                              isChecked
                                ? 'shadow-[0_0_10px_var(--theme-glow)] bg-[var(--theme-primary)] border-[var(--theme-primary)]'
                                : 'bg-transparent border-theme-border hover:border-theme-primary'
                            }`}
                          >
                            {isChecked ? (
                              <Check
                                className="w-3.5 h-3.5 stroke-[3] text-[var(--theme-surface)]"
                              />
                            ) : (
                              <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-border)] opacity-0 hover:opacity-100 transition-opacity" />
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* 3. RIGHT PANE: PROGRESS & STREAKS (Width: 280px) */}
                  <div className="w-[280px] min-w-[280px] max-w-[280px] h-[38px] px-3 grid grid-cols-12 gap-1 items-center border-l border-theme-border flex-shrink-0">
                    {/* % */}
                    <div className="col-span-2 text-center">
                      <span
                        className={`font-mono font-bold text-[11px] ${
                          isOverachieved ? 'text-amber-400' : 'text-theme-progress'
                        }`}
                      >
                        {goalPercentage}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="col-span-4 px-1">
                      <div className="w-full bg-theme-surface h-3.5 rounded-sm overflow-hidden p-[1px] border border-theme-borderLight">
                        <div
                          className={`h-full rounded-xs transition-all duration-500 ${
                            isOverachieved
                              ? 'bg-gradient-to-r from-amber-500 to-yellow-400 shadow-[0_0_8px_rgba(245,158,11,0.5)]'
                              : 'bg-gradient-to-r from-theme-progress to-theme-highlight shadow-[0_0_10px_var(--theme-glow)]'
                          }`}
                          style={{ width: `${cappedProgress}%` }}
                        />
                      </div>
                    </div>

                    {/* Count */}
                    <div className="col-span-3 text-center">
                      <span className="font-mono text-[10px] text-theme-textSecondary font-semibold whitespace-nowrap">
                        {completedCount} / {habit.target}
                      </span>
                    </div>

                    {/* Streak */}
                    <div className="col-span-3 flex items-center justify-center">
                      <div
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold flex items-center justify-center min-w-[24px] ${
                          currentStreak >= 5
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                            : currentStreak > 0
                            ? 'bg-theme-surfaceLight text-theme-text border border-theme-borderLight'
                            : 'text-theme-muted'
                        }`}
                        title={`Current Streak: ${currentStreak} days`}
                      >
                        {currentStreak}
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
};
