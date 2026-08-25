import { useState, useMemo, useCallback, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Habit, HabitCompletionMap } from '../types/habit';
import { DailyNotesMap, DailyNote } from '../types/notes';
import { User } from '../types/auth';
import {
  generateMonthDays,
  groupDaysByWeeks,
} from '../utils/dates';
import {
  calculateDailyProgress,
  calculateWeeklyProgress,
  calculateAllHabitsStats,
  getTopHabits,
  calculateMonthOverview,
} from '../utils/calculations';
import {
  loadStoredHabits,
  saveStoredHabits,
  loadStoredCompletions,
  saveStoredCompletions,
  loadStoredNotes,
  saveStoredNotes,
  loadStoredTheme,
  saveStoredTheme,
  loadStoredYear,
  saveStoredYear,
  loadStoredMonth,
  saveStoredMonth,
  clearMonthCompletions,
  clearAllCompletions,
  resetToDefaults,
} from '../utils/storage';

export function useHabitTracker(currentUser: User | null) {
  const userId = currentUser?.id;

  const [year, setYearState] = useState<number>(() => loadStoredYear());
  const [month, setMonthState] = useState<number>(() => loadStoredMonth());
  const [habits, setHabitsState] = useState<Habit[]>(() => loadStoredHabits(userId));
  const [completions, setCompletionsState] = useState<HabitCompletionMap>(() => loadStoredCompletions(userId));
  const [notes, setNotesState] = useState<DailyNotesMap>(() => loadStoredNotes(userId));
  const [selectedThemeId, setSelectedThemeIdState] = useState<string>(() => loadStoredTheme(userId));
  const [selectedWeek, setSelectedWeek] = useState<number | null>(null);

  // Default active simulated day to actual today's date
  const [simulatedTodayDay, setSimulatedTodayDay] = useState<number>(() => {
    const today = new Date();
    return today.getDate();
  });

  // Shared row hover state
  const [hoveredHabitId, setHoveredHabitId] = useState<string | null>(null);

  // Reload user data when active user changes
  useEffect(() => {
    setHabitsState(loadStoredHabits(userId));
    setCompletionsState(loadStoredCompletions(userId));
    setNotesState(loadStoredNotes(userId));
    setSelectedThemeIdState(loadStoredTheme(userId));
    setSelectedWeek(null);
  }, [userId]);

  // Synchronize year changes
  const setYear = useCallback((newYear: number) => {
    setYearState(newYear);
    saveStoredYear(newYear);
  }, []);

  // Synchronize month changes
  const setMonth = useCallback((newMonth: number) => {
    setMonthState(newMonth);
    saveStoredMonth(newMonth);
    setSelectedWeek(null);
  }, []);

  // Synchronize theme changes
  const setTheme = useCallback((themeId: string) => {
    setSelectedThemeIdState(themeId);
    saveStoredTheme(themeId, userId);
  }, [userId]);

  // Generate calendar days for the current year & month
  const days = useMemo(() => {
    return generateMonthDays(year, month, simulatedTodayDay);
  }, [year, month, simulatedTodayDay]);

  // Group days into 5 week chunks
  const weekGroups = useMemo(() => {
    return groupDaysByWeeks(days);
  }, [days]);

  // Calculate daily progress for charts
  const dailyProgress = useMemo(() => {
    return calculateDailyProgress(habits, days, completions);
  }, [habits, days, completions]);

  // Calculate weekly progress for bars & cards
  const weeklyProgress = useMemo(() => {
    return calculateWeeklyProgress(habits, weekGroups, completions, days.length);
  }, [habits, weekGroups, completions, days.length]);

  // Calculate habit stats for progress & streaks table
  const habitStats = useMemo(() => {
    return calculateAllHabitsStats(habits, days, completions);
  }, [habits, days, completions]);

  // Calculate top 5 habits
  const topHabits = useMemo(() => {
    return getTopHabits(habitStats);
  }, [habitStats]);

  // Calculate month overview stats (Donut & metrics)
  const monthOverview = useMemo(() => {
    return calculateMonthOverview(habits, days, completions, simulatedTodayDay);
  }, [habits, days, completions, simulatedTodayDay]);

  // Checkbox toggle handler
  const toggleHabitCompletion = useCallback((habitId: string, dateKey: string) => {
    setCompletionsState((prev: HabitCompletionMap) => {
      const habitComps = { ...(prev[habitId] || {}) };
      const currentVal = Boolean(habitComps[dateKey]);
      habitComps[dateKey] = !currentVal;

      const next = {
        ...prev,
        [habitId]: habitComps,
      };

      saveStoredCompletions(next, userId);

      // Celebratory confetti on check
      if (!currentVal) {
        try {
          confetti({
            particleCount: 22,
            spread: 45,
            origin: { y: 0.8 },
            colors: ['#00e5ff', '#f43f5e', '#a855f7', '#10b981', '#f97316'],
            ticks: 100,
            scalar: 0.65,
          });
        } catch {}
      }

      return next;
    });
  }, [userId]);

  // Add new habit handler
  const addHabit = useCallback((habitData: Omit<Habit, 'id' | 'order'>) => {
    setHabitsState((prev: Habit[]) => {
      const newId = `h-${Date.now()}`;
      const nextHabit: Habit = {
        ...habitData,
        id: newId,
        order: prev.length + 1,
        active: habitData.active ?? true,
      };
      const updated = [...prev, nextHabit];
      saveStoredHabits(updated, userId);
      return updated;
    });
  }, [userId]);

  // Edit existing habit handler
  const updateHabit = useCallback((habitId: string, updatedData: Partial<Habit>) => {
    setHabitsState((prev: Habit[]) => {
      let targetOrder = updatedData.order;
      let updated = [...prev];

      if (targetOrder !== undefined) {
        const currentIndex = updated.findIndex((h) => h.id === habitId);
        if (currentIndex !== -1) {
          const [movedHabit] = updated.splice(currentIndex, 1);
          const newIndex = Math.max(0, Math.min(updated.length, targetOrder - 1));
          updated.splice(newIndex, 0, { ...movedHabit, ...updatedData });
          updated = updated.map((h, idx) => ({ ...h, order: idx + 1 }));
        }
      } else {
        updated = updated.map((h: Habit) => {
          if (h.id === habitId) {
            return { ...h, ...updatedData };
          }
          return h;
        });
      }

      saveStoredHabits(updated, userId);
      return updated;
    });
  }, [userId]);

  // Move habit up
  const moveHabitUp = useCallback((habitId: string) => {
    setHabitsState((prev: Habit[]) => {
      const index = prev.findIndex((h) => h.id === habitId);
      if (index <= 0) return prev;
      const updated = [...prev];
      const temp = updated[index];
      updated[index] = updated[index - 1];
      updated[index - 1] = temp;
      const reordered = updated.map((h, idx) => ({ ...h, order: idx + 1 }));
      saveStoredHabits(reordered, userId);
      return reordered;
    });
  }, [userId]);

  // Move habit down
  const moveHabitDown = useCallback((habitId: string) => {
    setHabitsState((prev: Habit[]) => {
      const index = prev.findIndex((h) => h.id === habitId);
      if (index === -1 || index >= prev.length - 1) return prev;
      const updated = [...prev];
      const temp = updated[index];
      updated[index] = updated[index + 1];
      updated[index + 1] = temp;
      const reordered = updated.map((h, idx) => ({ ...h, order: idx + 1 }));
      saveStoredHabits(reordered, userId);
      return reordered;
    });
  }, [userId]);

  // Reorder habit (drag and drop)
  const reorderHabits = useCallback((draggedId: string, dropId: string) => {
    setHabitsState((prev: Habit[]) => {
      const draggedIndex = prev.findIndex(h => h.id === draggedId);
      const dropIndex = prev.findIndex(h => h.id === dropId);
      if (draggedIndex === -1 || dropIndex === -1 || draggedIndex === dropIndex) return prev;
      
      const updated = [...prev];
      const [draggedItem] = updated.splice(draggedIndex, 1);
      updated.splice(dropIndex, 0, draggedItem);
      
      const reordered = updated.map((h, idx) => ({ ...h, order: idx + 1 }));
      saveStoredHabits(reordered, userId);
      return reordered;
    });
  }, [userId]);

  // Delete habit handler
  const deleteHabit = useCallback((habitId: string) => {
    setHabitsState((prev: Habit[]) => {
      const updated = prev
        .filter((h: Habit) => h.id !== habitId)
        .map((h, idx) => ({ ...h, order: idx + 1 }));
      saveStoredHabits(updated, userId);
      return updated;
    });

    setCompletionsState((prev: HabitCompletionMap) => {
      const next = { ...prev };
      delete next[habitId];
      saveStoredCompletions(next, userId);
      return next;
    });
  }, [userId]);

  // Save or update note for a specific day
  const saveNote = useCallback((dateKey: string, noteData: Partial<DailyNote>) => {
    setNotesState((prev) => {
      const existing = prev[dateKey] || { dateKey, text: '' };
      const updatedNote: DailyNote = {
        ...existing,
        ...noteData,
        dateKey,
        updatedAt: new Date().toISOString(),
      };
      const next = { ...prev, [dateKey]: updatedNote };
      saveStoredNotes(next, userId);
      return next;
    });
  }, [userId]);

  // Delete note for a specific day
  const deleteNote = useCallback((dateKey: string) => {
    setNotesState((prev) => {
      const next = { ...prev };
      delete next[dateKey];
      saveStoredNotes(next, userId);
      return next;
    });
  }, [userId]);

  // Reset completions only for the current selected month
  const resetCurrentMonth = useCallback(() => {
    setCompletionsState((prev: HabitCompletionMap) => {
      return clearMonthCompletions(prev, year, month, userId);
    });
    setSelectedWeek(null);
  }, [year, month, userId]);

  // Clear all completions across all months
  const clearAllData = useCallback(() => {
    const empty = clearAllCompletions(userId);
    setCompletionsState(empty);
    setSelectedWeek(null);
  }, [userId]);

  // Reset habits back to default template
  const resetToTemplateHabits = useCallback(() => {
    const defaults = resetToDefaults(userId);
    setHabitsState(defaults.habits);
    setCompletionsState(defaults.completions);
    setSelectedWeek(null);
  }, [userId]);

  return {
    year,
    setYear,
    month,
    setMonth,
    habits,
    days,
    weekGroups,
    selectedWeek,
    setSelectedWeek,
    simulatedTodayDay,
    setSimulatedTodayDay,
    hoveredHabitId,
    setHoveredHabitId,
    selectedThemeId,
    setTheme,
    dailyProgress,
    weeklyProgress,
    habitStats,
    topHabits,
    monthOverview,
    completions,
    notes,
    saveNote,
    deleteNote,
    toggleHabitCompletion,
    addHabit,
    updateHabit,
    moveHabitUp,
    moveHabitDown,
    reorderHabits,
    deleteHabit,
    resetCurrentMonth,
    clearAllData,
    resetToTemplateHabits,
  };
}
