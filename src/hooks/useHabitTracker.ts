import { useState, useMemo, useCallback, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Habit, HabitCompletionMap } from '../types/habit';
import { DailyNotesMap, DailyNote } from '../types/notes';
import { User } from '../types/auth';
import { supabase } from '../lib/supabase';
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
  loadStoredTheme,
  saveStoredTheme,
  loadStoredYear,
  saveStoredYear,
  loadStoredMonth,
  saveStoredMonth,
} from '../utils/storage';

export function useHabitTracker(currentUser: User | null) {
  const userId = currentUser?.id;

  const [year, setYearState] = useState<number>(() => loadStoredYear());
  const [month, setMonthState] = useState<number>(() => loadStoredMonth());
  const [habits, setHabitsState] = useState<Habit[]>([]);
  const [completions, setCompletionsState] = useState<HabitCompletionMap>({});
  const [notes, setNotesState] = useState<DailyNotesMap>({});
  const [selectedThemeId, setSelectedThemeIdState] = useState<string>(() => loadStoredTheme(userId));
  const [selectedWeek, setSelectedWeek] = useState<number | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  // Default active simulated day to actual today's date
  const [simulatedTodayDay, setSimulatedTodayDay] = useState<number>(() => {
    const today = new Date();
    return today.getDate();
  });

  const [hoveredHabitId, setHoveredHabitId] = useState<string | null>(null);

  // Fetch initial data
  useEffect(() => {
    if (!userId) {
      setHabitsState([]);
      setCompletionsState({});
      setNotesState({});
      setIsLoading(false);
      return;
    }

    let isMounted = true;
    setIsLoading(true);

    const fetchData = async () => {
      // Fetch habits
      const { data: habitsData, error: habitsError } = await supabase
        .from('habits')
        .select('*')
        .eq('user_id', userId)
        .eq('is_archived', false)
        .order('order', { ascending: true })
        .order('created_at', { ascending: true });

      if (habitsError) {
        console.error('Error loading habits:', habitsError);
      }

      // Format habits
      const loadedHabits: Habit[] = (habitsData || []).map((h) => ({
        id: h.id,
        order: h.order || 0,
        name: h.name,
        description: h.description,
        category: h.category,
        icon: h.icon,
        target: h.target_count, // mapping target_count to target in UI
        active: h.active,
        createdAt: h.created_at,
      }));

      // Fetch completions
      const { data: completionsData, error: compsError } = await supabase
        .from('habit_completions')
        .select('*')
        .eq('user_id', userId);

      if (compsError) {
        console.error('Error loading completions:', compsError);
      }

      const loadedCompletions: HabitCompletionMap = {};
      (completionsData || []).forEach((c) => {
        if (!loadedCompletions[c.habit_id]) {
          loadedCompletions[c.habit_id] = {};
        }
        loadedCompletions[c.habit_id][c.completed_date] = c.completed;
      });

      // Fetch notes
      const { data: notesData, error: notesError } = await supabase
        .from('daily_notes')
        .select('*')
        .eq('user_id', userId);

      if (notesError) {
        console.error('Error loading notes:', notesError);
      }

      const loadedNotes: DailyNotesMap = {};
      (notesData || []).forEach((n) => {
        loadedNotes[n.date_key] = {
          dateKey: n.date_key,
          text: n.text,
          updatedAt: n.updated_at,
        };
      });

      if (isMounted) {
        setHabitsState(loadedHabits);
        setCompletionsState(loadedCompletions);
        setNotesState(loadedNotes);
        setSelectedThemeIdState(loadStoredTheme(userId));
        setSelectedWeek(null);
        setIsLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [userId]);

  const setYear = useCallback((newYear: number) => {
    setYearState(newYear);
    saveStoredYear(newYear);
  }, []);

  const setMonth = useCallback((newMonth: number) => {
    setMonthState(newMonth);
    saveStoredMonth(newMonth);
    setSelectedWeek(null);
  }, []);

  const setTheme = useCallback((themeId: string) => {
    setSelectedThemeIdState(themeId);
    saveStoredTheme(themeId, userId);
  }, [userId]);

  const days = useMemo(() => {
    return generateMonthDays(year, month, simulatedTodayDay);
  }, [year, month, simulatedTodayDay]);

  const weekGroups = useMemo(() => {
    return groupDaysByWeeks(days);
  }, [days]);

  const dailyProgress = useMemo(() => {
    return calculateDailyProgress(habits, days, completions);
  }, [habits, days, completions]);

  const weeklyProgress = useMemo(() => {
    return calculateWeeklyProgress(habits, weekGroups, completions, days.length);
  }, [habits, weekGroups, completions, days.length]);

  const habitStats = useMemo(() => {
    return calculateAllHabitsStats(habits, days, completions);
  }, [habits, days, completions]);

  const topHabits = useMemo(() => {
    return getTopHabits(habitStats);
  }, [habitStats]);

  const monthOverview = useMemo(() => {
    return calculateMonthOverview(habits, days, completions, simulatedTodayDay);
  }, [habits, days, completions, simulatedTodayDay]);

  const toggleHabitCompletion = useCallback(async (habitId: string, dateKey: string) => {
    if (!userId) return;

    // Optimistic UI Update
    setCompletionsState((prev: HabitCompletionMap) => {
      const habitComps = { ...(prev[habitId] || {}) };
      const currentVal = Boolean(habitComps[dateKey]);
      habitComps[dateKey] = !currentVal;

      const next = { ...prev, [habitId]: habitComps };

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

    const isCurrentlyCompleted = Boolean(completions[habitId]?.[dateKey]);

    if (!isCurrentlyCompleted) {
      // Upsert to complete
      const { error } = await supabase.from('habit_completions').upsert({
        habit_id: habitId,
        user_id: userId,
        completed_date: dateKey,
        completed: true,
      }, { onConflict: 'habit_id,completed_date' });
      
      if (error) console.error('Failed to save completion:', error);
    } else {
      // Delete to uncomplete
      const { error } = await supabase.from('habit_completions')
        .delete()
        .eq('habit_id', habitId)
        .eq('user_id', userId)
        .eq('completed_date', dateKey);

      if (error) console.error('Failed to remove completion:', error);
    }

  }, [userId, completions]);

  const addHabit = useCallback(async (habitData: Omit<Habit, 'id' | 'order'>) => {
    if (!userId) return;
    
    // Calculate new order
    const order = habits.length + 1;
    
    const { data, error } = await supabase.from('habits').insert({
      user_id: userId,
      name: habitData.name,
      description: habitData.description,
      category: habitData.category,
      icon: habitData.icon,
      target_count: habitData.target,
      active: habitData.active ?? true,
      order: order,
    }).select().single();

    if (error) {
      console.error('Failed to add habit:', error);
      return;
    }

    if (data) {
      const newHabit: Habit = {
        id: data.id,
        order: data.order,
        name: data.name,
        description: data.description,
        category: data.category,
        icon: data.icon,
        target: data.target_count,
        active: data.active,
        createdAt: data.created_at,
      };
      setHabitsState((prev: Habit[]) => [...prev, newHabit]);
    }
  }, [userId, habits]);

  const updateHabit = useCallback(async (habitId: string, updatedData: Partial<Habit>) => {
    if (!userId) return;

    // We do an optimistic local update for speed
    setHabitsState((prev: Habit[]) => prev.map((h) => h.id === habitId ? { ...h, ...updatedData } : h));

    const { error } = await supabase.from('habits').update({
      name: updatedData.name,
      description: updatedData.description,
      category: updatedData.category,
      icon: updatedData.icon,
      target_count: updatedData.target,
      active: updatedData.active,
      updated_at: new Date().toISOString(),
    }).eq('id', habitId).eq('user_id', userId);

    if (error) console.error('Failed to update habit:', error);
  }, [userId]);

  // Bulk update order in Supabase
  const updateOrderInDb = async (newHabits: Habit[]) => {
    for (const h of newHabits) {
      await supabase.from('habits')
        .update({ order: h.order })
        .eq('id', h.id)
        .eq('user_id', userId);
    }
  };

  const moveHabitUp = useCallback(async (habitId: string) => {
    setHabitsState((prev: Habit[]) => {
      const index = prev.findIndex((h) => h.id === habitId);
      if (index <= 0) return prev;
      const updated = [...prev];
      const temp = updated[index];
      updated[index] = updated[index - 1];
      updated[index - 1] = temp;
      const reordered = updated.map((h, idx) => ({ ...h, order: idx + 1 }));
      updateOrderInDb(reordered);
      return reordered;
    });
  }, [userId]);

  const moveHabitDown = useCallback(async (habitId: string) => {
    setHabitsState((prev: Habit[]) => {
      const index = prev.findIndex((h) => h.id === habitId);
      if (index === -1 || index >= prev.length - 1) return prev;
      const updated = [...prev];
      const temp = updated[index];
      updated[index] = updated[index + 1];
      updated[index + 1] = temp;
      const reordered = updated.map((h, idx) => ({ ...h, order: idx + 1 }));
      updateOrderInDb(reordered);
      return reordered;
    });
  }, [userId]);

  const reorderHabits = useCallback(async (draggedId: string, dropId: string) => {
    setHabitsState((prev: Habit[]) => {
      const draggedIndex = prev.findIndex(h => h.id === draggedId);
      const dropIndex = prev.findIndex(h => h.id === dropId);
      if (draggedIndex === -1 || dropIndex === -1 || draggedIndex === dropIndex) return prev;
      
      const updated = [...prev];
      const [draggedItem] = updated.splice(draggedIndex, 1);
      updated.splice(dropIndex, 0, draggedItem);
      
      const reordered = updated.map((h, idx) => ({ ...h, order: idx + 1 }));
      updateOrderInDb(reordered);
      return reordered;
    });
  }, [userId]);

  const deleteHabit = useCallback(async (habitId: string) => {
    if (!userId) return;

    // Optimistic UI Update
    setHabitsState((prev: Habit[]) => prev.filter((h) => h.id !== habitId).map((h, idx) => ({ ...h, order: idx + 1 })));
    setCompletionsState((prev: HabitCompletionMap) => {
      const next = { ...prev };
      delete next[habitId];
      return next;
    });

    const { error } = await supabase.from('habits').delete().eq('id', habitId).eq('user_id', userId);
    if (error) console.error('Failed to delete habit:', error);
  }, [userId]);

  const saveNote = useCallback(async (dateKey: string, noteData: Partial<DailyNote>) => {
    if (!userId) return;

    // Optimistic
    setNotesState((prev: DailyNotesMap) => {
      const existing = prev[dateKey] || { dateKey, text: '' };
      const updatedNote: DailyNote = {
        ...existing,
        ...noteData,
        dateKey,
        updatedAt: new Date().toISOString(),
      };
      return { ...prev, [dateKey]: updatedNote };
    });

    const { error } = await supabase.from('daily_notes').upsert({
      user_id: userId,
      date_key: dateKey,
      text: noteData.text,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'user_id,date_key' });

    if (error) console.error('Failed to save note:', error);
  }, [userId]);

  const deleteNote = useCallback(async (dateKey: string) => {
    if (!userId) return;

    // Optimistic
    setNotesState((prev: DailyNotesMap) => {
      const next = { ...prev };
      delete next[dateKey];
      return next;
    });

    const { error } = await supabase.from('daily_notes').delete().eq('user_id', userId).eq('date_key', dateKey);
    if (error) console.error('Failed to delete note:', error);
  }, [userId]);

  // Bulk data removals logic updated to Supabase (using RPC or direct match query)
  const resetCurrentMonth = useCallback(async () => {
    if (!userId) return;
    
    // Find all dateKeys for this month
    const prefix = `${year}-${month.toString().padStart(2, '0')}`;
    
    setCompletionsState((prev: HabitCompletionMap) => {
      const next = { ...prev };
      Object.keys(next).forEach((habitId) => {
        Object.keys(next[habitId]).forEach((dateKey) => {
          if (dateKey.startsWith(prefix)) {
            delete next[habitId][dateKey];
          }
        });
      });
      return next;
    });

    // Delete in supabase: we can delete by matching date prefix or just range
    const startMonth = `${prefix}-01`;
    const endMonth = `${prefix}-31`;
    
    const { error } = await supabase.from('habit_completions')
      .delete()
      .eq('user_id', userId)
      .gte('completed_date', startMonth)
      .lte('completed_date', endMonth);
      
    if (error) console.error('Failed to clear month completions:', error);
    
    setSelectedWeek(null);
  }, [year, month, userId]);

  const clearAllData = useCallback(async () => {
    if (!userId) return;
    
    setCompletionsState({});
    setSelectedWeek(null);

    const { error } = await supabase.from('habit_completions').delete().eq('user_id', userId);
    if (error) console.error('Failed to clear all completions:', error);
  }, [userId]);

  const resetToTemplateHabits = useCallback(async () => {
    // Left as not implemented for Supabase as it requires inserting templates to DB
    console.warn('resetToTemplateHabits is disabled for Supabase implementation. Need to define server templates first.');
  }, []);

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
    isLoading, // We can expose this if we want to show a spinner on the dashboard
  };
}
