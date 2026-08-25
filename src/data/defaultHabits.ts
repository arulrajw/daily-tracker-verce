import { Habit, HabitCompletionMap } from '../types/habit';
import { formatDateKey } from '../utils/dates';

export const INITIAL_HABITS: Habit[] = [
  { id: 'h-1', order: 1, name: 'Drink enough water', icon: '💧', target: 20, category: 'Health', active: true },
  { id: 'h-2', order: 2, name: 'Move your body (walk, stretch, workout)', icon: '🏃', target: 15, category: 'Fitness', active: true },
  { id: 'h-3', order: 3, name: 'Get outside / fresh air', icon: '🍃', target: 20, category: 'Wellness', active: true },
  { id: 'h-4', order: 4, name: 'Eat a balanced meal (or veggies/fruit)', icon: '🥗', target: 20, category: 'Nutrition', active: true },
  { id: 'h-5', order: 5, name: 'Take vitamins or medication', icon: '💊', target: 15, category: 'Health', active: true },
  { id: 'h-6', order: 6, name: 'Read for 10-20 minutes', icon: '📖', target: 10, category: 'Growth', active: true },
  { id: 'h-7', order: 7, name: 'Journal or brain-dump', icon: '✍️', target: 30, category: 'Mindfulness', active: true },
  { id: 'h-8', order: 8, name: 'Plan your top 3 priorities for the day', icon: '🎯', target: 15, category: 'Productivity', active: true },
  { id: 'h-9', order: 9, name: 'Deep focus work (no distractions)', icon: '⚡', target: 25, category: 'Productivity', active: true },
  { id: 'h-10', order: 10, name: 'Tidy one small space', icon: '🧹', target: 20, category: 'Lifestyle', active: true },
  { id: 'h-11', order: 11, name: 'Practice gratitude (1-3 things)', icon: '🙏', target: 30, category: 'Mindfulness', active: true },
  { id: 'h-12', order: 12, name: 'Limit social media or screen time', icon: '⏱️', target: 25, category: 'Discipline', active: true },
  { id: 'h-13', order: 13, name: 'Learn something new (podcast, video)', icon: '💡', target: 15, category: 'Growth', active: true },
  { id: 'h-14', order: 14, name: 'Check in with your mood or energy', icon: '✨', target: 30, category: 'Mindfulness', active: true },
  { id: 'h-15', order: 15, name: 'Wake up without hitting snooze', icon: '⏰', target: 30, category: 'Discipline', active: true },
  { id: 'h-16', order: 16, name: "Write down tomorrow's top task", icon: '📝', target: 15, category: 'Productivity', active: true },
  { id: 'h-17', order: 17, name: 'Prepare one healthy snack', icon: '🍎', target: 20, category: 'Nutrition', active: true },
  { id: 'h-18', order: 18, name: 'Take a 10-minute walk after a meal', icon: '🚶', target: 10, category: 'Fitness', active: true },
  { id: 'h-19', order: 19, name: 'Put your phone away 30 minutes before bed', icon: '📴', target: 25, category: 'Discipline', active: true },
  { id: 'h-20', order: 20, name: 'Go to bed on time', icon: '🌙', target: 20, category: 'Sleep', active: true },
];

/**
 * Generates realistic completion dataset for February 2026 closely matching the reference screenshot
 */
export function generateInitialCompletions(year: number = 2026, month: number = 2): HabitCompletionMap {
  const completions: HabitCompletionMap = {};

  // Pattern definitions for each habit for days 1 to 20 (Week 1, 2, and first 6 days of Week 3)
  // 1 means completed on that day, 0 means pending
  const patterns: Record<string, number[]> = {
    'h-1':  [1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1], // 15 done, 6 streak
    'h-2':  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0], // 16 done, 5 streak
    'h-3':  [1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1], // 12 done, 6 streak
    'h-4':  [1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1], // 13 done, 6 streak
    'h-5':  [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 1, 1], // 8 done, 3 streak
    'h-6':  [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 1, 1, 1], // 11 done, 4 streak
    'h-7':  [0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 1, 1, 1], // 9 done, 4 streak
    'h-8':  [1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 1, 1], // 9 done, 3 streak
    'h-9':  [1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0], // 14 done, 5 streak
    'h-10': [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 1, 1, 1, 1, 0], // 8 done, 4 streak
    'h-11': [1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0, 1, 1], // 11 done, 2 streak
    'h-12': [1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 0, 0, 1, 1, 1, 1], // 11 done, 4 streak
    'h-13': [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1], // 13 done, 6 streak
    'h-14': [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 0, 0, 1, 1, 1, 1], // 11 done, 4 streak
    'h-15': [0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 1, 1], // 9 done, 3 streak
    'h-16': [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1], // 15 done, 6 streak
    'h-17': [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 1, 1], // 10 done, 3 streak
    'h-18': [1, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 1, 1, 0], // 11 done, 3 streak
    'h-19': [0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 1], // 10 done, 2 streak
    'h-20': [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 1], // 9 done, 2 streak
  };

  INITIAL_HABITS.forEach(habit => {
    completions[habit.id] = {};
    const habitPattern = patterns[habit.id] || [];

    for (let day = 1; day <= 28; day++) {
      const dateKey = formatDateKey(year, month, day);
      const isCompleted = day <= habitPattern.length ? habitPattern[day - 1] === 1 : false;
      completions[habit.id][dateKey] = isCompleted;
    }
  });

  return completions;
}
