import React, { useState, useRef, useEffect } from 'react';
import { User as UserIcon, LogOut, LogIn, ChevronDown, Sparkles } from 'lucide-react';
import { User } from '../../types/auth';

interface UserMenuProps {
  user: User | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export const UserMenu: React.FC<UserMenuProps> = ({
  user,
  onOpenAuth,
  onLogout,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) {
    return (
      <button
        type="button"
        onClick={onOpenAuth}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-theme-text font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-cyan-600/20 active:scale-[0.98]"
      >
        <LogIn className="w-3.5 h-3.5" />
        <span>Sign In</span>
      </button>
    );
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-theme-cardElevated/90 hover:bg-theme-cardHeader border border-theme-borderLight hover:border-theme-primary/40 text-theme-text transition-all text-xs font-medium shadow-xs"
      >
        <span className="text-sm leading-none">{user.avatar || '🥋'}</span>
        <span className="font-sans font-semibold max-w-[100px] truncate text-theme-text">{user.name}</span>
        <ChevronDown className={`w-3 h-3 text-theme-textMuted transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div 
          className="absolute right-0 mt-2 w-56 border border-theme-borderLight rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] p-2 z-50 animate-in fade-in zoom-in-95 duration-150"
          style={{ backgroundColor: '#0B1220' }}
        >
          <div className="px-3 py-2 border-b border-theme-border mb-1.5">
            <p className="text-xs font-bold text-white truncate">{user.name}</p>
            <p className="text-[11px] text-gray-400 font-mono truncate">{user.email}</p>
            <div className="flex items-center gap-1 mt-1 text-[10px] text-theme-primary font-mono">
              <Sparkles className="w-3 h-3" />
              <span>Isolated Personal Workspace</span>
            </div>
          </div>

          <div className="space-y-0.5">
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onOpenAuth();
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-theme-textSecondary hover:bg-theme-cardHover hover:text-theme-text transition-colors"
            >
              <UserIcon className="w-3.5 h-3.5 text-theme-textMuted" />
              <span>Switch Account</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onLogout();
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
