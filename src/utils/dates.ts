import { DayInfo, WeekColor, WeekGroup } from '../types/habit';

export const WEEK_COLORS: Record<WeekColor, { hex: string; bg: string; border: string; glow: string; text: string }> = {
  week1: { hex: 'var(--theme-primary)', bg: 'rgba(var(--theme-primary-rgb), 0.15)', border: 'var(--theme-primary)', glow: '0 0 10px rgba(var(--theme-primary-rgb), 0.4)', text: 'text-theme-primary' },
  week2: { hex: 'var(--theme-primary)', bg: 'rgba(var(--theme-primary-rgb), 0.15)', border: 'var(--theme-primary)', glow: '0 0 10px rgba(var(--theme-primary-rgb), 0.4)', text: 'text-theme-primary' },
  week3: { hex: 'var(--theme-primary)', bg: 'rgba(var(--theme-primary-rgb), 0.15)', border: 'var(--theme-primary)', glow: '0 0 10px rgba(var(--theme-primary-rgb), 0.4)', text: 'text-theme-primary' },
  week4: { hex: 'var(--theme-primary)', bg: 'rgba(var(--theme-primary-rgb), 0.15)', border: 'var(--theme-primary)', glow: '0 0 10px rgba(var(--theme-primary-rgb), 0.4)', text: 'text-theme-primary' },
  week5: { hex: 'var(--theme-primary)', bg: 'rgba(var(--theme-primary-rgb), 0.15)', border: 'var(--theme-primary)', glow: '0 0 10px rgba(var(--theme-primary-rgb), 0.4)', text: 'text-theme-primary' },
};

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const DAY_NAMES_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * Returns the number of days in a given year and month (1-indexed month: 1=Jan, 12=Dec)
 */
export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

/**
 * Formats date key string YYYY-MM-DD
 */
export function formatDateKey(year: number, month: number, day: number): string {
  const m = month.toString().padStart(2, '0');
  const d = day.toString().padStart(2, '0');
  return `${year}-${m}-${d}`;
}

/**
 * Generates all day objects for a given month and year
 */
export function generateMonthDays(year: number, month: number, simulatedToday?: number): DayInfo[] {
  const totalDays = getDaysInMonth(year, month);
  const days: DayInfo[] = [];

  const now = new Date();
  const isCurrentActualMonth = now.getFullYear() === year && (now.getMonth() + 1) === month;
  const currentActualDay = now.getDate();

  for (let day = 1; day <= totalDays; day++) {
    const date = new Date(year, month - 1, day);
    const dayOfWeek = date.getDay(); // 0 = Sun, 6 = Sat
    const dayName = DAY_NAMES_SHORT[dayOfWeek];
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    // Week grouping: 1-7 (Week 1), 8-14 (Week 2), 15-21 (Week 3), 22-28 (Week 4), 29-31 (Week 5)
    let weekIndex = 0;
    if (day <= 7) weekIndex = 0;
    else if (day <= 14) weekIndex = 1;
    else if (day <= 21) weekIndex = 2;
    else if (day <= 28) weekIndex = 3;
    else weekIndex = 4;

    // Is today check: allow simulated today (e.g. Feb 20 for default demo or actual current day)
    let isToday = false;
    if (simulatedToday !== undefined) {
      isToday = day === simulatedToday;
    } else if (isCurrentActualMonth) {
      isToday = day === currentActualDay;
    }

    days.push({
      dayNumber: day,
      dateKey: formatDateKey(year, month, day),
      dayName,
      dayShort: dayName.substring(0, 2),
      isWeekend,
      isToday,
      weekIndex,
      weekNumber: weekIndex + 1,
    });
  }

  return days;
}

/**
 * Groups days into 5 standard calendar week blocks (1-7, 8-14, 15-21, 22-28, 29-31)
 */
export function groupDaysByWeeks(days: DayInfo[]): WeekGroup[] {
  const weekColors: WeekColor[] = ['week1', 'week2', 'week3', 'week4', 'week5'];
  const groups: WeekGroup[] = [];

  for (let i = 0; i < 5; i++) {
    const weekDays = days.filter(d => d.weekIndex === i);
    const weekColor = weekColors[i];
    const colorInfo = WEEK_COLORS[weekColor];

    groups.push({
      weekNumber: i + 1,
      weekLabel: `Week ${i + 1}`,
      weekColor,
      colorHex: colorInfo.hex,
      bgHex: colorInfo.bg,
      borderHex: colorInfo.border,
      days: weekDays,
    });
  }

  return groups;
}

/**
 * Returns formatted range string for week (e.g. '1-7', '8-14', '15-21', '22-28', '29-31')
 */
export function getWeekDaysRange(weekNumber: number, totalDays: number): string {
  switch (weekNumber) {
    case 1: return '1–7';
    case 2: return '8–14';
    case 3: return '15–21';
    case 4: return '22–28';
    case 5: return totalDays > 28 ? `29–${totalDays}` : 'None';
    default: return '';
  }
}
