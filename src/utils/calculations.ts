import {
  Habit,
  HabitCompletionMap,
  DayInfo,
  WeekGroup,
  DailyProgressData,
  WeeklyProgressData,
  HabitStats,
  MonthOverviewStats
} from '../types/habit';

/**
 * Calculates daily progress percentage for all days in the month
 */
export function calculateDailyProgress(
  habits: Habit[],
  days: DayInfo[],
  completions: HabitCompletionMap
): DailyProgressData[] {
  const activeHabits = habits.filter(h => h.active);
  const totalHabits = activeHabits.length;

  return days.map(day => {
    let completedCount = 0;
    if (totalHabits > 0) {
      activeHabits.forEach(habit => {
        if (completions[habit.id]?.[day.dateKey]) {
          completedCount++;
        }
      });
    }

    const percentage = totalHabits > 0 ? Math.round((completedCount / totalHabits) * 100) : 0;

    return {
      dayNumber: day.dayNumber,
      dateKey: day.dateKey,
      dayName: day.dayName,
      completedCount,
      totalHabits,
      percentage,
      weekNumber: day.weekNumber,
      weekColor: `week${day.weekNumber}` as any,
    };
  });
}

/**
 * Calculates weekly progress stats for the 5 week groups
 */
export function calculateWeeklyProgress(
  habits: Habit[],
  weekGroups: WeekGroup[],
  completions: HabitCompletionMap,
  _totalDaysInMonth: number
): WeeklyProgressData[] {
  const activeHabits = habits.filter(h => h.active);
  const totalHabits = activeHabits.length;

  return weekGroups.map(group => {
    const daysInGroup = group.days.length;
    const totalPossible = totalHabits * daysInGroup;
    let completedCount = 0;

    if (totalHabits > 0 && daysInGroup > 0) {
      group.days.forEach(day => {
        activeHabits.forEach(habit => {
          if (completions[habit.id]?.[day.dateKey]) {
            completedCount++;
          }
        });
      });
    }

    const percentage = totalPossible > 0 ? Math.round((completedCount / totalPossible) * 100) : 0;
    const daysRange = daysInGroup > 0
      ? `${group.days[0].dayNumber}–${group.days[daysInGroup - 1].dayNumber}`
      : 'None';

    return {
      weekNumber: group.weekNumber,
      weekLabel: group.weekLabel,
      weekColor: group.weekColor,
      colorHex: group.colorHex,
      completedCount,
      totalPossible,
      percentage,
      daysRange,
      isActive: daysInGroup > 0,
    };
  });
}

/**
 * Calculates current consecutive streak and all-time best streak for a single habit in the month
 */
export function calculateHabitStreaks(
  habitId: string,
  days: DayInfo[],
  completions: HabitCompletionMap
): { currentStreak: number; bestStreak: number } {
  let currentStreak = 0;
  let bestStreak = 0;
  let tempStreak = 0;

  // Scan through all days in chronological order
  for (let i = 0; i < days.length; i++) {
    const isDone = Boolean(completions[habitId]?.[days[i].dateKey]);
    if (isDone) {
      tempStreak++;
      if (tempStreak > bestStreak) {
        bestStreak = tempStreak;
      }
    } else {
      tempStreak = 0;
    }
  }

  // Calculate current active streak backwards from the latest day with activity or today
  // Find the last day index that has any completion or up to today
  let lastCheckedDayIndex = -1;
  for (let i = days.length - 1; i >= 0; i--) {
    if (completions[habitId]?.[days[i].dateKey]) {
      lastCheckedDayIndex = i;
      break;
    }
  }

  if (lastCheckedDayIndex !== -1) {
    for (let i = lastCheckedDayIndex; i >= 0; i--) {
      if (completions[habitId]?.[days[i].dateKey]) {
        currentStreak++;
      } else {
        break;
      }
    }
  }

  return {
    currentStreak: Math.max(0, currentStreak),
    bestStreak: Math.max(bestStreak, currentStreak),
  };
}

/**
 * Calculates comprehensive stats for all habits
 */
export function calculateAllHabitsStats(
  habits: Habit[],
  days: DayInfo[],
  completions: HabitCompletionMap
): HabitStats[] {
  return habits.map(habit => {
    let completedCount = 0;
    days.forEach(day => {
      if (completions[habit.id]?.[day.dateKey]) {
        completedCount++;
      }
    });

    const target = habit.target || days.length;
    // Goal completion percentage: e.g. 15 / 20 = 75%, 16 / 15 = 107%
    const goalPercentage = target > 0 ? Math.round((completedCount / target) * 100) : 0;
    const completionPercentage = days.length > 0 ? Math.round((completedCount / days.length) * 100) : 0;

    const { currentStreak, bestStreak } = calculateHabitStreaks(habit.id, days, completions);

    // Week-by-week completion counts
    const weekCompletions = [0, 0, 0, 0, 0];
    days.forEach(day => {
      if (completions[habit.id]?.[day.dateKey]) {
        weekCompletions[day.weekIndex] = (weekCompletions[day.weekIndex] || 0) + 1;
      }
    });

    return {
      habitId: habit.id,
      name: habit.name,
      target,
      completedCount,
      completionPercentage,
      goalPercentage,
      currentStreak,
      bestStreak,
      weekCompletions,
    };
  });
}

/**
 * Calculates top 5 habits sorted by goal percentage descending
 */
export function getTopHabits(habitStats: HabitStats[]): HabitStats[] {
  return [...habitStats]
    .sort((a, b) => {
      if (b.goalPercentage !== a.goalPercentage) {
        return b.goalPercentage - a.goalPercentage;
      }
      return b.completedCount - a.completedCount;
    })
    .slice(0, 5);
}

/**
 * Calculates monthly overview aggregate numbers
 */
export function calculateMonthOverview(
  habits: Habit[],
  days: DayInfo[],
  completions: HabitCompletionMap,
  selectedTodayDayNumber?: number
): MonthOverviewStats {
  const activeHabits = habits.filter(h => h.active);
  const totalHabits = activeHabits.length;

  let totalDoneCompletions = 0;
  activeHabits.forEach(habit => {
    days.forEach(day => {
      if (completions[habit.id]?.[day.dateKey]) {
        totalDoneCompletions++;
      }
    });
  });

  // Total Goal capacity = sum of targets for all active habits
  const totalGoalCapacity = activeHabits.reduce((acc, h) => acc + (h.target || days.length), 0);
  const totalPendingCompletions = Math.max(0, totalGoalCapacity - totalDoneCompletions);

  const overallCompletionPercentage = totalGoalCapacity > 0
    ? Math.round((totalDoneCompletions / totalGoalCapacity) * 100)
    : 0;

  // Today's stats:
  // If simulated or current day is provided, find that day
  let targetDay = days.find(d => d.isToday);
  if (!targetDay && selectedTodayDayNumber) {
    targetDay = days.find(d => d.dayNumber === selectedTodayDayNumber);
  }
  if (!targetDay && days.length > 0) {
    targetDay = days[0]; // fallback
  }

  let todayCompletedCount = 0;
  if (targetDay && totalHabits > 0) {
    activeHabits.forEach(habit => {
      if (completions[habit.id]?.[targetDay!.dateKey]) {
        todayCompletedCount++;
      }
    });
  }

  const todayPercentage = totalHabits > 0 ? Math.round((todayCompletedCount / totalHabits) * 100) : 0;

  return {
    totalHabits,
    totalDoneCompletions,
    totalPendingCompletions,
    totalGoalCapacity,
    overallCompletionPercentage,
    todayCompletedCount,
    todayTotalCount: totalHabits,
    todayPercentage,
  };
}
