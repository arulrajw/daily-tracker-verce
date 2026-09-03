import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppTheme } from '../types/theme';
import { THEMES, getThemeById, applyThemeToDocument } from '../utils/themeManager';

interface ThemeContextType {
  activeTheme: AppTheme;
  setTheme: (themeId: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeThemeId, setActiveThemeId] = useState<string>('dark');


  useEffect(() => {
    try {
      const savedThemeId = localStorage.getItem('tracker_theme_id');
      if (savedThemeId && THEMES.some(t => t.id === savedThemeId)) {
        setActiveThemeId(savedThemeId);
      }
    } catch (e) {
      console.warn('Failed to load theme preferences from localStorage');
    }
  }, []);

  useEffect(() => {
    const newTheme = getThemeById(activeThemeId);
    applyThemeToDocument(newTheme);

    try {
      localStorage.setItem('tracker_theme_id', activeThemeId);
    } catch (e) {
      // Ignore local storage errors
    }
  }, [activeThemeId]);

  const setTheme = (themeId: string) => {
    setActiveThemeId(themeId);
  };


  const activeTheme = getThemeById(activeThemeId);

  return (
    <ThemeContext.Provider value={{ activeTheme, setTheme }}>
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
