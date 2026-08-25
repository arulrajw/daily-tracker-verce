import React from 'react';
import { Sparkles, Calendar, Activity, CheckCircle } from 'lucide-react';
import { UserMenu } from '../auth/UserMenu';
import { ThemeSelector } from '../ui/ThemeSelector';
import { User } from '../../types/auth';

interface TopNavBarProps {
  currentUser: User | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  currentUser,
  onOpenAuth,
  onLogout,
}) => {
  return (
    <header 
      className="bg-theme-card/80 backdrop-blur-lg border rounded-xl px-4 py-2.5 flex items-center justify-between relative z-50 transition-all duration-300"
      style={{
        borderColor: 'var(--theme-primary)',
        boxShadow: '0 0 15px var(--theme-primary)'
      }}
    >
      {/* Brand & Logo */}
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-theme-primary to-theme-accent flex items-center justify-center text-white shadow-md shadow-theme-primary/20">
          <Activity className="w-4 h-4" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span 
              className="font-sans font-black text-sm uppercase tracking-wider"
              style={{ color: 'var(--theme-primary)', textShadow: '0 0 10px var(--theme-primary)' }}
            >
              DAILY TRACKER
            </span>
            <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 bg-theme-primary/10 text-theme-primary border border-theme-primary/30 rounded uppercase">
              PRO
            </span>
          </div>
          <p className="text-[10px] text-theme-textMuted font-mono hidden sm:block">
            Global Multi-User Daily Habit & Training Dashboard
          </p>
        </div>
      </div>

      {/* Right Controls: Theme Selector + User Menu */}
      <div className="flex items-center gap-2.5">
        {/* Visual Theme Selector */}
        <ThemeSelector />

        {/* User Account / Login Button */}
        <UserMenu
          user={currentUser}
          onOpenAuth={onOpenAuth}
          onLogout={onLogout}
        />
      </div>
    </header>
  );
};
