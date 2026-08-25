import { Habit, HabitCompletionMap } from '../types/habit';
import { DailyNotesMap } from '../types/notes';
import { INITIAL_HABITS } from '../data/defaultHabits';

export const ALLOWED_YEARS = [2026, 2027, 2028];

function getScopedKey(baseKey: string, userId?: string): string {
  if (userId) {
    return `${baseKey}_user_${userId}`;
  }
  return `${baseKey}_default`;
}

export function loadStoredHabits(userId?: string): Habit[] {
  try {
    const key = getScopedKey('habit_tracker_habits_v4', userId);
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((h: Habit, idx: number) => ({
          ...h,
          order: h.order || idx + 1,
        }));
      }
    }
  } catch (err) {
    console.error('Failed to load stored habits', err);
  }
  return INITIAL_HABITS;
}

export function saveStoredHabits(habits: Habit[], userId?: string): void {
  try {
    const key = getScopedKey('habit_tracker_habits_v4', userId);
    localStorage.setItem(key, JSON.stringify(habits));
  } catch (err) {
    console.error('Failed to save habits', err);
  }
}

export function loadStoredCompletions(userId?: string): HabitCompletionMap {
  try {
    const key = getScopedKey('habit_tracker_completions_v4', userId);
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Failed to load stored completions', err);
  }
  return {};
}

export function saveStoredCompletions(completions: HabitCompletionMap, userId?: string): void {
  try {
    const key = getScopedKey('habit_tracker_completions_v4', userId);
    localStorage.setItem(key, JSON.stringify(completions));
  } catch (err) {
    console.error('Failed to save completions', err);
  }
}

export function loadStoredNotes(userId?: string): DailyNotesMap {
  try {
    const key = getScopedKey('habit_tracker_notes_v4', userId);
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Failed to load stored notes', err);
  }
  return {};
}

export function saveStoredNotes(notes: DailyNotesMap, userId?: string): void {
  try {
    const key = getScopedKey('habit_tracker_notes_v4', userId);
    localStorage.setItem(key, JSON.stringify(notes));
  } catch (err) {
    console.error('Failed to save notes', err);
  }
}

export function loadStoredTheme(userId?: string): string {
  try {
    const key = getScopedKey('habit_tracker_theme_v4', userId);
    const raw = localStorage.getItem(key);
    if (raw) return raw;
  } catch {}
  return 'auto_seasonal'; // Default to beautiful auto-seasonal 12 months
}

export function saveStoredTheme(themeId: string, userId?: string): void {
  try {
    const key = getScopedKey('habit_tracker_theme_v4', userId);
    localStorage.setItem(key, themeId);
  } catch {}
}

export function loadStoredYear(): number {
  try {
    const raw = localStorage.getItem('habit_tracker_year_v4');
    if (raw) {
      const num = parseInt(raw, 10);
      if (ALLOWED_YEARS.includes(num)) return num;
    }
  } catch {}
  return 2026;
}

export function saveStoredYear(year: number): void {
  try {
    localStorage.setItem('habit_tracker_year_v4', year.toString());
  } catch {}
}

export function loadStoredMonth(): number {
  try {
    const raw = localStorage.getItem('habit_tracker_month_v4');
    if (raw) {
      const num = parseInt(raw, 10);
      if (!isNaN(num) && num >= 1 && num <= 12) return num;
    }
  } catch {}
  return new Date().getMonth() + 1;
}

export function saveStoredMonth(month: number): void {
  try {
    localStorage.setItem('habit_tracker_month_v4', month.toString());
  } catch {}
}

/**
 * Clears all completions for a specific year and month
 */
export function clearMonthCompletions(
  completions: HabitCompletionMap,
  year: number,
  month: number,
  userId?: string
): HabitCompletionMap {
  const monthPrefix = `${year}-${month.toString().padStart(2, '0')}`;
  const updated: HabitCompletionMap = {};

  Object.keys(completions).forEach((habitId) => {
    updated[habitId] = {};
    const habitComps = completions[habitId] || {};
    Object.keys(habitComps).forEach((dateKey) => {
      if (!dateKey.startsWith(monthPrefix)) {
        updated[habitId][dateKey] = habitComps[dateKey];
      }
    });
  });

  saveStoredCompletions(updated, userId);
  return updated;
}

/**
 * Clears all completions across all months
 */
export function clearAllCompletions(userId?: string): HabitCompletionMap {
  const empty: HabitCompletionMap = {};
  saveStoredCompletions(empty, userId);
  return empty;
}

/**
 * Resets habits back to default template
 */
export function resetToDefaults(userId?: string): { habits: Habit[]; completions: HabitCompletionMap } {
  const habits = INITIAL_HABITS;
  const completions: HabitCompletionMap = {};

  saveStoredHabits(habits, userId);
  saveStoredCompletions(completions, userId);

  return { habits, completions };
}
