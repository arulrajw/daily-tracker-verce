import { AppTheme } from '../types/theme';

export const THEMES: AppTheme[] = [
  {
    id: 'dark',
    name: 'Dark Theme',
    description: 'A sleek, modern dark theme.',
    icon: '🌙',
    type: 'special',
    colors: {
      gradient: 'linear-gradient(135deg, #0F172A 0%, #1E293B 40%, #334155 65%, #020617 100%)',
      primary: '#38BDF8',
      primaryLight: '#7DD3FC',
      surface: 'rgba(15, 23, 42, 0.45)',
      surfaceLight: 'rgba(15, 23, 42, 0.65)',
      border: 'rgba(255,255,255,0.15)',
      glow: 'rgba(56, 189, 248, 0.5)',
      textPrimary: '#F8FAFC',
      heading: '#F1F5F9',
      accent: '#38BDF8',
      textSecondary: '#94A3B8',
      textMuted: '#64748B',
      highlight: '#0EA5E9',
      chart: '#38BDF8',
      week1: '#38BDF8',
      week2: '#0EA5E9',
      week3: '#0284C7',
      week4: '#0369A1',
      week5: '#075985',
      progress: '#38BDF8',
      calendar: '#F1F5F9',
    }
  },
  {
    id: 'light',
    name: 'White Theme',
    description: 'A clean and bright white theme.',
    icon: '☀️',
    type: 'special',
    colors: {
      gradient: 'linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 40%, #CBD5E1 65%, #FFFFFF 100%)',
      primary: '#0284C7',
      primaryLight: '#38BDF8',
      surface: 'rgba(255, 255, 255, 0.6)',
      surfaceLight: 'rgba(255, 255, 255, 0.8)',
      border: 'rgba(0,0,0,0.1)',
      glow: 'rgba(2, 132, 199, 0.3)',
      textPrimary: '#0F172A',
      heading: '#020617',
      accent: '#0284C7',
      textSecondary: '#475569',
      textMuted: '#94A3B8',
      highlight: '#0369A1',
      chart: '#0284C7',
      week1: '#0284C7',
      week2: '#0369A1',
      week3: '#075985',
      week4: '#0F172A',
      week5: '#1E293B',
      progress: '#0284C7',
      calendar: '#0F172A',
    }
  }
];

export const getThemeById = (id: string): AppTheme => {
  return THEMES.find(t => t.id === id) || THEMES[0];
};

export const applyThemeToDocument = (theme: AppTheme) => {
  const root = document.documentElement;

  // Set standard theme variables based on exact specs
  root.style.setProperty('--theme-gradient', theme.colors.gradient);
  root.style.setProperty('--theme-primary', theme.colors.primary);
  root.style.setProperty('--theme-primary-light', theme.colors.primaryLight);
  root.style.setProperty('--theme-surface', theme.colors.surface);
  root.style.setProperty('--theme-surface-light', theme.colors.surfaceLight);
  root.style.setProperty('--theme-border', theme.colors.border);
  root.style.setProperty('--theme-glow', theme.colors.glow);
  
  // Directly apply the background gradient to the body to ensure it visually updates
  document.body.style.background = theme.colors.gradient;
  document.body.style.backgroundAttachment = 'fixed';
  document.body.style.backgroundSize = '200% 200%';
  
  // Apply typography/semantic colors
  root.style.setProperty('--theme-text-primary', theme.colors.textPrimary);
  root.style.setProperty('--theme-heading', theme.colors.heading);
  root.style.setProperty('--theme-accent', theme.colors.accent);
  root.style.setProperty('--theme-text-secondary', theme.colors.textSecondary);
  root.style.setProperty('--theme-text-muted', theme.colors.textMuted);
  root.style.setProperty('--theme-highlight', theme.colors.highlight);
  root.style.setProperty('--theme-chart', theme.colors.chart);
  root.style.setProperty('--theme-week1', theme.colors.week1);
  root.style.setProperty('--theme-week2', theme.colors.week2);
  root.style.setProperty('--theme-week3', theme.colors.week3);
  root.style.setProperty('--theme-week4', theme.colors.week4);
  root.style.setProperty('--theme-week5', theme.colors.week5);
  root.style.setProperty('--theme-progress', theme.colors.progress);
  root.style.setProperty('--theme-calendar', theme.colors.calendar);
  
  // Tailwind variants conversion helper for backwards compatibility
  const hexToRgb = (hex: string) => {
    if (/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)) {
      let c = hex.substring(1).split('');
      if (c.length === 3) {
        c = [c[0], c[0], c[1], c[1], c[2], c[2]];
      }
      const num = parseInt(c.join(''), 16);
      return [(num >> 16) & 255, (num >> 8) & 255, num & 255].join(', ');
    }
    return '255, 255, 255'; // Fallback
  };
  
  root.style.setProperty('--theme-primary-rgb', hexToRgb(theme.colors.primary));
};
