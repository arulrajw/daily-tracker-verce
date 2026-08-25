import { AppTheme } from '../types/theme';

export const THEMES: AppTheme[] = [
  {
    id: 'january',
    name: 'Arctic Aurora',
    description: 'Cold blue + cyan + subtle aurora.',
    icon: '❄️',
    type: 'monthly',
    colors: {
      gradient: 'linear-gradient(135deg, #102A43 0%, #155E75 45%, #164E63 70%, #0F172A 100%)',
      primary: '#38BDF8',
      primaryLight: '#7DD3FC',
      surface: 'rgba(10, 15, 25, 0.45)',
      surfaceLight: 'rgba(10, 15, 25, 0.65)',
      border: 'rgba(255,255,255,0.25)',
      glow: 'rgba(56, 189, 248, 0.5)',
      textPrimary: '#F8FAFC',
      heading: '#E0F2FE',
      accent: '#22D3EE',
      textSecondary: '#7DD3FC',
      textMuted: '#94A3B8',
      highlight: '#67E8F9',
      chart: '#22D3EE',
      week1: '#38BDF8',
      week2: '#22D3EE',
      week3: '#67E8F9',
      week4: '#60A5FA',
      week5: '#A5F3FC',
      progress: '#22D3EE',
      calendar: '#E0F2FE',
    }
  },
  {
    id: 'february',
    name: 'Rose Sunset',
    description: 'Pink + rose + romantic sunset.',
    icon: '❤️',
    type: 'monthly',
    colors: {
      gradient: 'linear-gradient(135deg, #3B0A2E 0%, #7F1D4D 45%, #BE185D 70%, #2B0A1A 100%)',
      primary: '#FB7185',
      primaryLight: '#FDA4AF',
      surface: 'rgba(25, 10, 15, 0.45)',
      surfaceLight: 'rgba(25, 10, 15, 0.65)',
      border: 'rgba(255,255,255,0.25)',
      glow: 'rgba(251, 113, 133, 0.5)',
      textPrimary: '#FFF1F2',
      heading: '#FFE4E6',
      accent: '#FB7185',
      textSecondary: '#FDA4AF',
      textMuted: '#FDA4AF',
      highlight: '#F43F5E',
      chart: '#FB7185',
      week1: '#FB7185',
      week2: '#F472B6',
      week3: '#E879F9',
      week4: '#FDA4AF',
      week5: '#FCA5A5',
      progress: '#FB7185',
      calendar: '#FFE4E6',
    }
  },
  {
    id: 'march',
    name: 'Emerald Forest',
    description: 'Deep green + emerald + forest.',
    icon: '🍀',
    type: 'monthly',
    colors: {
      gradient: 'linear-gradient(135deg, #052E16 0%, #065F46 40%, #047857 70%, #022C22 100%)',
      primary: '#34D399',
      primaryLight: '#6EE7B7',
      surface: 'rgba(5, 20, 15, 0.45)',
      surfaceLight: 'rgba(5, 20, 15, 0.65)',
      border: 'rgba(255,255,255,0.25)',
      glow: 'rgba(52, 211, 153, 0.5)',
      textPrimary: '#ECFDF5',
      heading: '#D1FAE5',
      accent: '#34D399',
      textSecondary: '#6EE7B7',
      textMuted: '#86EFAC',
      highlight: '#10B981',
      chart: '#34D399',
      week1: '#34D399',
      week2: '#22C55E',
      week3: '#84CC16',
      week4: '#10B981',
      week5: '#4ADE80',
      progress: '#34D399',
      calendar: '#D1FAE5',
    }
  },
  {
    id: 'april',
    name: 'Lavender Dream',
    description: 'Purple + lavender + dreamy.',
    icon: '🌸',
    type: 'monthly',
    colors: {
      gradient: 'linear-gradient(135deg, #24113F 0%, #4C1D95 40%, #6D28D9 65%, #25103D 100%)',
      primary: '#C084FC',
      primaryLight: '#D8B4FE',
      surface: 'rgba(20, 10, 30, 0.45)',
      surfaceLight: 'rgba(20, 10, 30, 0.65)',
      border: 'rgba(255,255,255,0.25)',
      glow: 'rgba(192, 132, 252, 0.5)',
      textPrimary: '#FAF5FF',
      heading: '#F3E8FF',
      accent: '#C084FC',
      textSecondary: '#D8B4FE',
      textMuted: '#C4B5FD',
      highlight: '#A855F7',
      chart: '#C084FC',
      week1: '#C084FC',
      week2: '#A78BFA',
      week3: '#E879F9',
      week4: '#818CF8',
      week5: '#D8B4FE',
      progress: '#C084FC',
      calendar: '#F3E8FF',
    }
  },
  {
    id: 'may',
    name: 'Golden Sun',
    description: 'Golden + warm + energetic.',
    icon: '☀️',
    type: 'monthly',
    colors: {
      gradient: 'linear-gradient(135deg, #422006 0%, #92400E 40%, #B45309 65%, #451A03 100%)',
      primary: '#FBBF24',
      primaryLight: '#FDE047',
      surface: 'rgba(30, 15, 5, 0.45)',
      surfaceLight: 'rgba(30, 15, 5, 0.65)',
      border: 'rgba(255,255,255,0.25)',
      glow: 'rgba(251, 191, 36, 0.5)',
      textPrimary: '#FFFBEB',
      heading: '#FEF3C7',
      accent: '#FBBF24',
      textSecondary: '#FCD34D',
      textMuted: '#FDE68A',
      highlight: '#F59E0B',
      chart: '#FBBF24',
      week1: '#FBBF24',
      week2: '#F59E0B',
      week3: '#FACC15',
      week4: '#F97316',
      week5: '#FCD34D',
      progress: '#FBBF24',
      calendar: '#FEF3C7',
    }
  },
  {
    id: 'june',
    name: 'Ocean Breeze',
    description: 'Ocean + cyan + deep blue.',
    icon: '🌊',
    type: 'monthly',
    colors: {
      gradient: 'linear-gradient(135deg, #042F3A 0%, #075985 40%, #0891B2 65%, #082F49 100%)',
      primary: '#22D3EE',
      primaryLight: '#67E8F9',
      surface: 'rgba(5, 20, 30, 0.45)',
      surfaceLight: 'rgba(5, 20, 30, 0.65)',
      border: 'rgba(255,255,255,0.25)',
      glow: 'rgba(34, 211, 238, 0.5)',
      textPrimary: '#ECFEFF',
      heading: '#CFFAFE',
      accent: '#22D3EE',
      textSecondary: '#67E8F9',
      textMuted: '#A5F3FC',
      highlight: '#06B6D4',
      chart: '#22D3EE',
      week1: '#22D3EE',
      week2: '#06B6D4',
      week3: '#38BDF8',
      week4: '#67E8F9',
      week5: '#0EA5E9',
      progress: '#22D3EE',
      calendar: '#CFFAFE',
    }
  },
  {
    id: 'july',
    name: 'Royal Galaxy',
    description: 'Royal blue + indigo + futuristic.',
    icon: '🌌',
    type: 'monthly',
    colors: {
      gradient: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 40%, #3730A3 65%, #111827 100%)',
      primary: '#60A5FA',
      primaryLight: '#93C5FD',
      surface: 'rgba(15, 20, 40, 0.45)',
      surfaceLight: 'rgba(15, 20, 40, 0.65)',
      border: 'rgba(255,255,255,0.25)',
      glow: 'rgba(96, 165, 250, 0.5)',
      textPrimary: '#F8FAFC',
      heading: '#DBEAFE',
      accent: '#60A5FA',
      textSecondary: '#93C5FD',
      textMuted: '#A5B4FC',
      highlight: '#818CF8',
      chart: '#60A5FA',
      week1: '#60A5FA',
      week2: '#818CF8',
      week3: '#A78BFA',
      week4: '#38BDF8',
      week5: '#93C5FD',
      progress: '#60A5FA',
      calendar: '#DBEAFE',
    }
  },
  {
    id: 'august',
    name: 'Tropical Leaf',
    description: 'Tropical green + nature.',
    icon: '🌴',
    type: 'monthly',
    colors: {
      gradient: 'linear-gradient(135deg, #052E16 0%, #166534 40%, #15803D 65%, #064E3B 100%)',
      primary: '#4ADE80',
      primaryLight: '#86EFAC',
      surface: 'rgba(5, 20, 10, 0.45)',
      surfaceLight: 'rgba(5, 20, 10, 0.65)',
      border: 'rgba(255,255,255,0.25)',
      glow: 'rgba(74, 222, 128, 0.5)',
      textPrimary: '#F0FDF4',
      heading: '#DCFCE7',
      accent: '#4ADE80',
      textSecondary: '#86EFAC',
      textMuted: '#BBF7D0',
      highlight: '#22C55E',
      chart: '#4ADE80',
      week1: '#4ADE80',
      week2: '#22C55E',
      week3: '#84CC16',
      week4: '#10B981',
      week5: '#86EFAC',
      progress: '#4ADE80',
      calendar: '#DCFCE7',
    }
  },
  {
    id: 'september',
    name: 'Amber Autumn',
    description: 'Autumn + amber + warm brown.',
    icon: '🍂',
    type: 'monthly',
    colors: {
      gradient: 'linear-gradient(135deg, #451A03 0%, #78350F 40%, #B45309 65%, #3F1D0A 100%)',
      primary: '#F59E0B',
      primaryLight: '#FCD34D',
      surface: 'rgba(30, 15, 5, 0.45)',
      surfaceLight: 'rgba(30, 15, 5, 0.65)',
      border: 'rgba(255,255,255,0.25)',
      glow: 'rgba(245, 158, 11, 0.5)',
      textPrimary: '#FFFBEB',
      heading: '#FEF3C7',
      accent: '#F59E0B',
      textSecondary: '#FBBF24',
      textMuted: '#FCD34D',
      highlight: '#D97706',
      chart: '#F59E0B',
      week1: '#F59E0B',
      week2: '#D97706',
      week3: '#FBBF24',
      week4: '#EA580C',
      week5: '#FCD34D',
      progress: '#F59E0B',
      calendar: '#FEF3C7',
    }
  },
  {
    id: 'october',
    name: 'Sunset Flame',
    description: 'Orange + sunset + fire.',
    icon: '🔥',
    type: 'monthly',
    colors: {
      gradient: 'linear-gradient(135deg, #431407 0%, #9A3412 40%, #EA580C 65%, #451A03 100%)',
      primary: '#FB923C',
      primaryLight: '#FDBA74',
      surface: 'rgba(30, 10, 5, 0.45)',
      surfaceLight: 'rgba(30, 10, 5, 0.65)',
      border: 'rgba(255,255,255,0.25)',
      glow: 'rgba(251, 146, 60, 0.5)',
      textPrimary: '#FFF7ED',
      heading: '#FFEDD5',
      accent: '#FB923C',
      textSecondary: '#FDBA74',
      textMuted: '#FED7AA',
      highlight: '#F97316',
      chart: '#FB923C',
      week1: '#FB923C',
      week2: '#F97316',
      week3: '#F59E0B',
      week4: '#EF4444',
      week5: '#FDBA74',
      progress: '#FB923C',
      calendar: '#FFEDD5',
    }
  },
  {
    id: 'november',
    name: 'Crimson Night',
    description: 'Crimson + red + dramatic.',
    icon: '🥀',
    type: 'monthly',
    colors: {
      gradient: 'linear-gradient(135deg, #450A0A 0%, #991B1B 40%, #B91C1C 65%, #2B0A0A 100%)',
      primary: '#F87171',
      primaryLight: '#FCA5A5',
      surface: 'rgba(30, 5, 5, 0.45)',
      surfaceLight: 'rgba(30, 5, 5, 0.65)',
      border: 'rgba(255,255,255,0.25)',
      glow: 'rgba(248, 113, 113, 0.5)',
      textPrimary: '#FFF1F2',
      heading: '#FFE4E6',
      accent: '#F87171',
      textSecondary: '#FCA5A5',
      textMuted: '#FDA4AF',
      highlight: '#EF4444',
      chart: '#F87171',
      week1: '#F87171',
      week2: '#EF4444',
      week3: '#FB7185',
      week4: '#DC2626',
      week5: '#FDA4AF',
      progress: '#F87171',
      calendar: '#FFE4E6',
    }
  },
  {
    id: 'december',
    name: 'Violet Winter',
    description: 'Violet + purple + winter/festival.',
    icon: '✨',
    type: 'monthly',
    colors: {
      gradient: 'linear-gradient(135deg, #1E1038 0%, #4C1D95 40%, #7C3AED 65%, #1E1B4B 100%)',
      primary: '#A78BFA',
      primaryLight: '#C4B5FD',
      surface: 'rgba(15, 10, 25, 0.45)',
      surfaceLight: 'rgba(15, 10, 25, 0.65)',
      border: 'rgba(255,255,255,0.25)',
      glow: 'rgba(167, 139, 250, 0.5)',
      textPrimary: '#FAF5FF',
      heading: '#F3E8FF',
      accent: '#A78BFA',
      textSecondary: '#C4B5FD',
      textMuted: '#DDD6FE',
      highlight: '#8B5CF6',
      chart: '#A78BFA',
      week1: '#A78BFA',
      week2: '#8B5CF6',
      week3: '#C084FC',
      week4: '#818CF8',
      week5: '#DDD6FE',
      progress: '#A78BFA',
      calendar: '#F3E8FF',
    }
  }
];

export const getThemeById = (id: string): AppTheme => {
  return THEMES.find(t => t.id === id) || THEMES[0];
};

export const getAutoSeasonalTheme = (month: number): AppTheme => {
  const monthNames = [
    'january', 'february', 'march', 'april', 'may', 'june',
    'july', 'august', 'september', 'october', 'november', 'december'
  ];
  const targetId = monthNames[(month - 1) % 12];
  return getThemeById(targetId);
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
