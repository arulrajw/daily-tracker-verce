import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Palette, Check, ChevronDown, Calendar } from 'lucide-react';
import { THEMES } from '../../utils/themeManager';
import { useTheme } from '../../contexts/ThemeContext';

// Stable shuffle algorithm so it doesn't reshuffle on every render
// but provides a non-chronological order.
const getShuffledThemes = () => {
  const themes = [...THEMES];
  // Simple deterministic shuffle
  for (let i = themes.length - 1; i > 0; i--) {
    const j = (i * 31) % (i + 1);
    [themes[i], themes[j]] = [themes[j], themes[i]];
  }
  return themes;
};

export const ThemeSelector: React.FC = () => {
  const { activeTheme, themeMode, setThemeMode, setManualTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Memoize shuffled themes so they stay consistent during session
  const displayThemes = useMemo(() => getShuffledThemes(), []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Theme Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-theme-cardElevated hover:bg-theme-cardHeader border border-theme-borderLight hover:border-theme-primary/40 text-theme-text transition-all text-xs font-mono font-semibold shadow-xs group"
        title="Change Visual Theme"
      >
        <Palette className="w-3.5 h-3.5 text-theme-primary group-hover:text-theme-accent transition-colors" />
        <span className="hidden sm:inline font-sans text-xs ml-1">
          {themeMode === 'seasonal' ? 'Auto — Seasonal' : activeTheme.name}
        </span>
        <ChevronDown className={`w-3 h-3 text-theme-textMuted transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Solid Opaque Dropdown Menu */}
      {isOpen && (
        <div 
          className="absolute right-0 mt-2 w-72 max-h-[75vh] overflow-y-auto custom-scrollbar border border-white/10 rounded-xl p-2 z-[99999] animate-in fade-in zoom-in-95 duration-150"
          style={{ 
            backgroundColor: '#0B1220', 
            opacity: 1, 
            boxShadow: '0 20px 60px rgba(0,0,0,0.5)' 
          }}
        >
          <div className="px-2 py-2 border-b border-white/10 mb-2 sticky top-0 z-10 flex justify-between items-center" style={{ backgroundColor: '#0B1220' }}>
            <p className="text-[10px] font-mono font-bold uppercase tracking-[1px] text-theme-muted">
              SELECT DASHBOARD THEME
            </p>
          </div>

          <div className="space-y-1 relative z-0">
            {/* Auto Seasonal Option */}
            <button
              type="button"
              onClick={() => {
                setThemeMode('seasonal');
                setIsOpen(false);
              }}
              className={`w-full flex items-center justify-between px-2.5 py-2.5 rounded-lg text-xs transition-colors text-left ${
                themeMode === 'seasonal'
                  ? 'bg-white/10 text-theme-text font-semibold border border-white/20'
                  : 'text-theme-textSecondary hover:bg-white/5 hover:text-theme-text border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded flex items-center justify-center border border-white/20">
                  <Calendar className="w-3.5 h-3.5 text-theme-textMuted" />
                </div>
                <div>
                  <p className="font-display font-bold text-sm leading-none text-theme-heading">AUTO — SEASONAL</p>
                  <p className="font-mono text-[10px] text-theme-muted tracking-[0.5px] mt-1.5">Changes dynamically per month</p>
                </div>
              </div>
              <div className="w-4 h-4 rounded-full border border-theme-textMuted flex items-center justify-center">
                {themeMode === 'seasonal' && <div className="w-2.5 h-2.5 rounded-full bg-theme-primary" />}
              </div>
            </button>

            <div className="h-px bg-white/10 my-2" />

            {/* Random Order Manual Themes */}
            {displayThemes.map((theme) => {
              const isSelected = themeMode === 'manual' && theme.id === activeTheme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => {
                    setManualTheme(theme.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-colors text-left group ${
                    isSelected
                      ? 'bg-white/10 text-theme-text font-semibold border border-white/20'
                      : 'text-theme-textSecondary hover:bg-white/5 hover:text-theme-text border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm w-5 text-center flex-shrink-0">{theme.icon}</span>
                    
                    {/* Gradient Pill Color Preview */}
                    <div 
                      className="h-4 w-12 rounded shadow-sm border border-black/20"
                      style={{ 
                        background: `linear-gradient(to right, ${theme.colors.primary}, ${theme.colors.primaryLight})`
                      }}
                    />
                    
                    {/* Theme Name (Generic) */}
                    <span 
                      className="font-sans font-medium whitespace-nowrap"
                      style={{ color: theme.colors.accent }}
                    >
                      {theme.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full border border-theme-textMuted flex items-center justify-center">
                      {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-theme-primary" />}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
