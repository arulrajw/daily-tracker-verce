import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppTheme, ThemeMode } from '../types/theme';
import { THEMES, getAutoSeasonalTheme, applyThemeToDocument } from '../utils/themeManager';

interface ThemeContextType {
  activeTheme: AppTheme;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  setManualTheme: (themeId: string) => void;
  setTrackerMonth: (month: number) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeMode, setThemeModeState] = useState<ThemeMode>('seasonal');
  const [manualThemeId, setManualThemeId] = useState<string>('january');
  const [trackerMonth, setTrackerMonthState] = useState<number>(new Date().getMonth() + 1);
  const [activeTheme, setActiveTheme] = useState<AppTheme>(getAutoSeasonalTheme(new Date().getMonth() + 1));

  useEffect(() => {
    try {
      const savedMode = localStorage.getItem('tracker_theme_mode') as ThemeMode;
      const savedThemeId = localStorage.getItem('tracker_theme_id');
      if (savedMode === 'manual' || savedMode === 'seasonal') {
        setThemeModeState(savedMode);
      }
      if (savedThemeId && THEMES.some(t => t.id === savedThemeId)) {
        setManualThemeId(savedThemeId);
      } else if (savedMode === 'manual') {
        // Fallback to seasonal if the saved manual theme no longer exists
        setThemeModeState('seasonal');
      }
    } catch (e) {
      console.warn('Failed to load theme preferences from localStorage');
    }
  }, []);

  useEffect(() => {
    let newTheme: AppTheme;
    if (themeMode === 'seasonal') {
      newTheme = getAutoSeasonalTheme(trackerMonth);
    } else {
      newTheme = THEMES.find(t => t.id === manualThemeId) || THEMES[0];
    }
    setActiveTheme(newTheme);
    applyThemeToDocument(newTheme);

    try {
      localStorage.setItem('tracker_theme_mode', themeMode);
      localStorage.setItem('tracker_theme_id', manualThemeId);
    } catch (e) {
      // Ignore local storage errors
    }
  }, [themeMode, manualThemeId, trackerMonth]);

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeState(mode);
  };

  const setManualTheme = (themeId: string) => {
    setThemeModeState('manual');
    setManualThemeId(themeId);
  };

  const setTrackerMonth = (month: number) => {
    setTrackerMonthState(month);
  };

  return (
    <ThemeContext.Provider value={{ activeTheme, themeMode, setThemeMode, setManualTheme, setTrackerMonth }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
