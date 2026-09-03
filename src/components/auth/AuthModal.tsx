import React, { useState } from 'react';
import { Lock, Mail, User as UserIcon, Sparkles, X, ArrowRight, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { registerUser, loginUser } from '../../utils/authStorage';
import { User } from '../../types/auth';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: User) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onAuthSuccess,
}) => {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (tab === 'login') {
      const res = await loginUser(email, password);
      if (res.success && res.user) {
        onAuthSuccess(res.user);
        onClose();
      } else {
        setError(res.error || 'Failed to sign in');
        setIsLoading(false);
      }
    } else {
      if (password !== confirmPassword) {
        setError('Passwords do not match');
        setIsLoading(false);
        return;
      }
      const res = await registerUser(name, email, password);
      if (res.success && res.user) {
        onAuthSuccess(res.user);
        onClose();
      } else {
        setError(res.error || 'Failed to create account');
        setIsLoading(false);
      }
    }
  };


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-theme-card border border-theme-borderLight rounded-2xl shadow-2xl overflow-hidden">
        {/* Top Header */}
        <div className="bg-gradient-to-r from-theme-primary/20 via-purple-500/20 to-pink-500/20 px-6 py-5 border-b border-theme-borderLight flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-theme-primary/20 text-theme-primary border border-cyan-500/30 shadow-xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-theme-text uppercase tracking-wider font-sans">
                {tab === 'login' ? 'Account Sign In' : 'Create Your Account'}
              </h2>
              <p className="text-xs text-theme-textMuted">Private & isolated habit tracking</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-theme-textMuted hover:text-theme-text p-1 rounded-lg hover:bg-theme-cardHeader transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-theme-border bg-theme-cardHeader">
          <button
            type="button"
            onClick={() => {
              setTab('login');
              setError('');
            }}
            className={`flex-1 py-3 text-xs font-mono font-bold uppercase tracking-wider transition-colors border-b-2 ${
              tab === 'login'
                ? 'border-theme-primary text-theme-primary bg-theme-primary/5'
                : 'border-transparent text-theme-textMuted hover:text-theme-text'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('register');
              setError('');
            }}
            className={`flex-1 py-3 text-xs font-mono font-bold uppercase tracking-wider transition-colors border-b-2 ${
              tab === 'register'
                ? 'border-theme-primary text-theme-primary bg-theme-primary/5'
                : 'border-transparent text-theme-textMuted hover:text-theme-text'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-medium">
              {error}
            </div>
          )}

          {tab === 'register' && (
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-theme-textSecondary mb-1">
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Johnson"
                  required
                  className="w-full bg-theme-cardElevated border border-theme-borderLight focus:border-theme-primary rounded-lg pl-9 pr-3.5 py-2 text-sm text-theme-text placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-theme-primary"
                />
                <UserIcon className="w-4 h-4 text-theme-textMuted absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-theme-textSecondary mb-1">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="athlete@example.com"
                required
                className="w-full bg-theme-cardElevated border border-theme-borderLight focus:border-theme-primary rounded-lg pl-9 pr-3.5 py-2 text-sm text-theme-text placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-theme-primary"
              />
              <Mail className="w-4 h-4 text-theme-textMuted absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-theme-textSecondary mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-theme-cardElevated border border-theme-borderLight focus:border-theme-primary rounded-lg pl-9 pr-10 py-2 text-sm text-theme-text placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-theme-primary font-mono"
              />
              <Lock className="w-4 h-4 text-theme-textMuted absolute left-3 top-1/2 -translate-y-1/2" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-theme-textMuted hover:text-theme-textSecondary"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {tab === 'register' && (
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-theme-textSecondary mb-1">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-theme-cardElevated border border-theme-borderLight focus:border-theme-primary rounded-lg pl-9 pr-3.5 py-2 text-sm text-theme-text placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-theme-primary font-mono"
                />
                <Lock className="w-4 h-4 text-theme-textMuted absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 px-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-theme-text font-mono font-bold text-xs uppercase tracking-wider rounded-lg transition-all shadow-md shadow-cyan-500/25 flex items-center justify-center gap-2 mt-2 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>
              {isLoading 
                ? 'Please wait...' 
                : (tab === 'login' ? 'Sign In to Tracker' : 'Create Free Account')}
            </span>
            {!isLoading && <ArrowRight className="w-3.5 h-3.5" />}
          </button>


        </form>

        {/* Footer Note */}
        <div className="px-6 py-3 border-t border-theme-border bg-theme-surfaceLight text-center">
          <p className="text-[11px] text-theme-textMuted">
            🔒 All habit and training data is strictly isolated to your account.
          </p>
        </div>
      </div>
    </div>
  );
};
