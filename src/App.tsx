import React, { useState, useEffect, useRef } from 'react';
import { supabase } from './lib/supabase';
import { useHabitTracker } from './hooks/useHabitTracker';
import { LoginPage } from './components/auth/LoginPage';
import { TopNavBar } from './components/dashboard/TopNavBar';
import { HeaderMonthSelector } from './components/dashboard/HeaderMonthSelector';
import { DailyProgressChart } from './components/dashboard/DailyProgressChart';
import { DailyOverview } from './components/dashboard/DailyOverview';
import { TodayProgress } from './components/dashboard/TodayProgress';
import { WeeklyProgressChart } from './components/dashboard/WeeklyProgressChart';
import { TopHabits } from './components/dashboard/TopHabits';
import { UnifiedHabitTrackerBoard } from './components/dashboard/UnifiedHabitTrackerBoard';
import { WeeklySummary } from './components/dashboard/WeeklySummary';
import { AddHabitModal } from './components/habits/AddHabitModal';
import { EditHabitModal } from './components/habits/EditHabitModal';
import { ResetModal } from './components/habits/ResetModal';
import { DailyNoteModal } from './components/habits/DailyNoteModal';
import { AuthModal } from './components/auth/AuthModal';
import { getActiveSessionUser, logoutUser } from './utils/authStorage';
import { Habit } from './types/habit';
import { User } from './types/auth';
import { useTheme } from './contexts/ThemeContext';

export function App() {
  // Current logged in user session
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    // Check active session on mount
    getActiveSessionUser().then((user) => {
      setCurrentUser(user);
      setIsAuthLoading(false);
    });

    // Listen for auth changes (login/logout/token refresh)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session) {
        setCurrentUser({
          id: session.user.id,
          name: session.user.user_metadata?.name || 'User',
          email: session.user.email || '',
          avatar: session.user.user_metadata?.avatar_url || '🥋',
          createdAt: session.user.created_at,
        });
      } else {
        setCurrentUser(null);
      }
      setIsAuthLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const {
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
    isLoading, // Destructured
  } = useHabitTracker(currentUser);

  // Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [selectedNoteDay, setSelectedNoteDay] = useState<number | null>(null);

  // Auth Handlers
  const handleAuthSuccess = (user: User) => {
    setCurrentUser(user);
    const today = new Date();
    setMonth(today.getMonth() + 1);
    setYear(today.getFullYear());
  };

  const handleLogout = async () => {
    await logoutUser();
    setCurrentUser(null);
  };

  // =========================================================================
  // AUTH GATE: If user is not logged in, show dedicated Full-Page Login Screen
  // =========================================================================
  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  if (!currentUser) {
    return <LoginPage onAuthSuccess={handleAuthSuccess} />;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-theme-surface flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-theme-primary"></div>
      </div>
    );
  }

  // Completed habits count for selected note day
  const noteDateKey = selectedNoteDay
    ? `${year}-${month.toString().padStart(2, '0')}-${selectedNoteDay.toString().padStart(2, '0')}`
    : '';

  const completedOnNoteDay = noteDateKey
    ? habits.filter((h) => h.active && completions[h.id]?.[noteDateKey]).length
    : 0;

  return (
    <div className="min-h-screen p-2.5 sm:p-4 md:p-6 lg:p-7 flex flex-col justify-between transition-all duration-700 relative overflow-x-hidden text-theme-text">
      {/* The background is now handled globally via the theme gradient on the body */}
      <div className="max-w-[1720px] mx-auto w-full space-y-3 sm:space-y-4 relative z-10">
        
        {/* ========================================================================= */}
        {/* TOP BAR: BRANDING + THEME SELECTOR + USER LOGIN / ACCOUNT MENU             */}
        {/* ========================================================================= */}
        <TopNavBar
          currentUser={currentUser}
          onOpenAuth={() => setIsAuthModalOpen(true)}
          onLogout={handleLogout}
        />

        {/* ========================================================================= */}
        {/* ROW 1: Month/Year Card | Daily Progress Area Chart | Daily Overview Card */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-stretch">
          {/* Top-Left: Month / Year Selector */}
          <div className="md:col-span-4 lg:col-span-3">
            <HeaderMonthSelector
              year={year}
              month={month}
              onYearChange={setYear}
              onMonthChange={setMonth}
              onReset={() => setIsResetModalOpen(true)}
              onOpenAddModal={() => setIsAddModalOpen(true)}
            />
          </div>

          {/* Top-Center: Daily Progress Area Chart */}
          <div className="md:col-span-8 lg:col-span-6">
            <DailyProgressChart
              data={dailyProgress}
              onDayClick={(dayNum: number) => {
                setSimulatedTodayDay(dayNum);
                setSelectedNoteDay(dayNum);
              }}
            />
          </div>

          {/* Top-Right: Daily Overview (Done / Pending / Goal + Donut) */}
          <div className="md:col-span-12 lg:col-span-3">
            <DailyOverview stats={monthOverview} />
          </div>
        </div>

        {/* ========================================================================= */}
        {/* ROW 2: Today's Progress | Weekly Progress Bars | Top 5 Daily Habits      */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-stretch">
          {/* Mid-Left: Today's Progress & Note Shortcut */}
          <div className="md:col-span-4 lg:col-span-3">
            <TodayProgress
              stats={monthOverview}
              todayDayNumber={simulatedTodayDay}
            />
          </div>

          {/* Mid-Center: Weekly Progress Chart (Daily bars grouped by week) */}
          <div className="md:col-span-8 lg:col-span-6">
            <WeeklyProgressChart
              dailyData={dailyProgress}
              weekGroups={weekGroups}
              selectedWeek={selectedWeek}
              onSelectWeek={setSelectedWeek}
            />
          </div>

          {/* Mid-Right: Top 5 Daily Habits (Star list) */}
          <div className="md:col-span-12 lg:col-span-3">
            <TopHabits topHabits={topHabits} />
          </div>
        </div>

        {/* ========================================================================= */}
        {/* ROW 3 (MAIN): SINGLE CONTINUOUS ZERO-GAP MASTER HABIT TRACKER BOARD       */}
        {/* ========================================================================= */}
        <div>
          <UnifiedHabitTrackerBoard
            habits={habits}
            days={days}
            weekGroups={weekGroups}
            completions={completions}
            notes={notes}
            habitStats={habitStats}
            selectedWeek={selectedWeek}
            simulatedTodayDay={simulatedTodayDay}
            onToggleHabit={toggleHabitCompletion}
            onSelectToday={setSimulatedTodayDay}
            onOpenNoteModal={(dayNumber) => setSelectedNoteDay(dayNumber)}
            onOpenAddModal={() => setIsAddModalOpen(true)}
            onEditHabit={(h: Habit) => setEditingHabit(h)}
            onMoveUp={moveHabitUp}
            onMoveDown={moveHabitDown}
            onReorder={reorderHabits}
          />
        </div>

        {/* ========================================================================= */}
        {/* ROW 4 (BOTTOM): Weekly Progress Navigation & Summaries                    */}
        {/* ========================================================================= */}
        <div>
          <WeeklySummary
            weeklyData={weeklyProgress}
            selectedWeek={selectedWeek}
            onSelectWeek={setSelectedWeek}
          />
        </div>

      </div>

      {/* ========================================================================= */}
      {/* MODALS                                                                    */}
      {/* ========================================================================= */}
      
      {/* Switch Account Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />

      {/* Add Habit Modal */}
      <AddHabitModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddHabit={addHabit}
      />

      {/* Edit Habit Modal */}
      <EditHabitModal
        isOpen={Boolean(editingHabit)}
        habit={editingHabit}
        totalHabitsCount={habits.length}
        onClose={() => setEditingHabit(null)}
        onUpdateHabit={updateHabit}
        onDeleteHabit={deleteHabit}
      />

      {/* Modern Reset Modal */}
      <ResetModal
        isOpen={isResetModalOpen}
        year={year}
        month={month}
        onClose={() => setIsResetModalOpen(false)}
        onResetMonth={resetCurrentMonth}
        onClearAll={clearAllData}
        onResetTemplate={resetToTemplateHabits}
      />

      {/* Daily Notes & Reflection Modal */}
      <DailyNoteModal
        isOpen={selectedNoteDay !== null}
        year={year}
        month={month}
        dayNumber={selectedNoteDay || simulatedTodayDay}
        existingNote={selectedNoteDay ? notes[noteDateKey] : undefined}
        completedHabitsCount={completedOnNoteDay}
        totalHabitsCount={habits.filter((h) => h.active).length}
        onClose={() => setSelectedNoteDay(null)}
        onSaveNote={saveNote}
        onDeleteNote={deleteNote}
      />
    </div>
  );
}
export default App;
