export type WeekColor = 'week1' | 'week2' | 'week3' | 'week4' | 'week5';

export interface Habit {
  id: string;
  order: number;
  name: string;
  description?: string;
  target: number; // monthly goal target (e.g. 20, 15, 30 days)
  category?: string;
  icon?: string;
  active: boolean;
  createdAt?: string;
}

export type HabitCompletionMap = {
  [habitId: string]: {
    [dateKey: string]: boolean; // 'YYYY-MM-DD' -> boolean
  };
};

export interface DayInfo {
  dayNumber: number;
  dateKey: string; // 'YYYY-MM-DD'
  dayName: string; // 'Sun', 'Mon', etc.
  dayShort: string; // 'Su', 'Mo', etc.
  isWeekend: boolean;
  isToday: boolean;
  weekIndex: number; // 0 to 4 (Week 1 to Week 5)
  weekNumber: number; // 1 to 5
}

export interface WeekGroup {
  weekNumber: number; // 1 to 5
  weekLabel: string; // 'Week 1', 'Week 2'
  weekColor: WeekColor;
  colorHex: string;
  bgHex: string;
  borderHex: string;
  days: DayInfo[];
}

export interface DailyProgressData {
  dayNumber: number;
  dateKey: string;
  dayName: string;
  completedCount: number;
  totalHabits: number;
  percentage: number;
  weekNumber: number;
  weekColor: WeekColor;
}

export interface WeeklyProgressData {
  weekNumber: number;
  weekLabel: string;
  weekColor: WeekColor;
  colorHex: string;
  completedCount: number;
  totalPossible: number;
  percentage: number;
  daysRange: string;
  isActive: boolean;
}

export interface HabitStats {
  habitId: string;
  name: string;
  target: number;
  completedCount: number;
  completionPercentage: number; // (completedCount / target) * 100 or vs total days
  goalPercentage: number; // (completedCount / target) * 100
  currentStreak: number;
  bestStreak: number;
  weekCompletions: number[];
}

export interface MonthOverviewStats {
  totalHabits: number;
  totalDoneCompletions: number;
  totalPendingCompletions: number;
  totalGoalCapacity: number;
  overallCompletionPercentage: number;
  todayCompletedCount: number;
  todayTotalCount: number;
  todayPercentage: number;
}
