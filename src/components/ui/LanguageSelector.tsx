import React, { useState, useRef, useEffect } from 'react';
import { Languages, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' }
];

export const LanguageSelector: React.FC = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageChange = (code: string) => {
    i18n.changeLanguage(code);
    localStorage.setItem('language', code);
    setIsOpen(false);
  };

  const activeLanguage = LANGUAGES.find((lang) => lang.code === i18n.language) || LANGUAGES[0];

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Language Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-theme-cardElevated hover:bg-theme-cardHeader border border-theme-borderLight hover:border-theme-primary/40 text-theme-text transition-all text-xs font-mono font-semibold shadow-xs group"
        title="Change Language"
      >
        <Languages className="w-3.5 h-3.5 text-theme-primary group-hover:text-theme-accent transition-colors" />
        <span className="hidden sm:inline font-sans text-xs ml-1 uppercase">
          {activeLanguage.code}
        </span>
        <ChevronDown className={`w-3 h-3 text-theme-textMuted transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Solid Opaque Dropdown Menu */}
      {isOpen && (
        <div 
          className="absolute right-0 mt-2 w-48 max-h-[75vh] overflow-y-auto custom-scrollbar border border-theme-border rounded-xl p-2 z-[99999] animate-in fade-in zoom-in-95 duration-150 bg-theme-surface"
          style={{ 
            opacity: 1, 
            boxShadow: '0 20px 60px rgba(0,0,0,0.5)' 
          }}
        >
          <div className="px-2 py-2 border-b border-theme-border mb-2 sticky top-0 z-10 flex justify-between items-center bg-theme-surface">
            <p className="text-[10px] font-mono font-bold uppercase tracking-[1px] text-theme-textMuted">
              SELECT LANGUAGE
            </p>
          </div>

          <div className="space-y-1 relative z-0">
            {LANGUAGES.map((lang) => {
              const isSelected = lang.code === activeLanguage.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => handleLanguageChange(lang.code)}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-colors text-left group ${
                    isSelected
                      ? 'bg-theme-primary/10 text-theme-text font-semibold border border-theme-primary/20'
                      : 'text-theme-textSecondary hover:bg-theme-primary/5 hover:text-theme-text border border-transparent'
                  }`}
                >
                  <div className="flex flex-col">
                    <span className="font-sans font-medium text-theme-text">
                      {lang.nativeName}
                    </span>
                    <span className="text-[10px] text-theme-textMuted">
                      {lang.name}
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
