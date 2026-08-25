export type ThemeMode = 'seasonal' | 'manual';

export interface ThemeColors {
  gradient: string;
  primary: string; // The primary background/border color
  primaryLight: string;
  surface: string;
  surfaceLight: string;
  border: string;
  glow: string;
  // Typography & Semantic Hierarchy
  textPrimary: string;
  heading: string;
  accent: string;
  textSecondary: string;
  textMuted: string;
  highlight: string;
  chart: string;
  week1: string;
  week2: string;
  week3: string;
  week4: string;
  week5: string;
  progress: string;
  calendar: string;
}

export interface AppTheme {
  id: string;
  name: string;
  description: string;
  icon: string;
  type: 'monthly' | 'special';
  colors: ThemeColors;
}
