import React, { useState } from 'react';
import {
  Lock,
  Mail,
  User as UserIcon,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Eye,
  EyeOff,
  Activity,
  CheckCircle2,
  Zap,
  Calendar,
  Flame,
  Award,
} from 'lucide-react';
import { registerUser, loginUser } from '../../utils/authStorage';
import { User } from '../../types/auth';

interface LoginPageProps {
  onAuthSuccess: (user: User) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onAuthSuccess }) => {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (tab === 'login') {
      const res = await loginUser(email, password);
      if (res.success && res.user) {
        onAuthSuccess(res.user);
      } else {
        setError(res.error || 'Invalid credentials. Please try again.');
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
      } else {
        setError(res.error || 'Failed to create account');
        setIsLoading(false);
      }
    }
  };


  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between relative overflow-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Ambient background glow orbs */}
      <div className="fixed top-[-15%] left-[-10%] w-[55vw] h-[55vw] rounded-full pointer-events-none blur-[140px] bg-theme-primary/10 z-0" />
      <div className="fixed bottom-[-15%] right-[-10%] w-[50vw] h-[50vw] rounded-full pointer-events-none blur-[150px] bg-purple-600/10 z-0" />
      <div className="fixed top-[40%] left-[30%] w-[35vw] h-[35vw] rounded-full pointer-events-none blur-[160px] bg-pink-500/5 z-0" />

      {/* Top Brand Header */}
      <header className="relative z-10 max-w-7xl mx-auto w-full px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 flex items-center justify-center text-theme-text shadow-lg shadow-cyan-500/25">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-sans font-black text-lg text-theme-text uppercase tracking-wider">
                DAILY TRACKER
              </span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-theme-primary/10 text-theme-primary border border-cyan-500/30 rounded uppercase">
                PRO
              </span>
            </div>
            <p className="text-[11px] text-theme-textMuted font-mono">
              High-Performance Habit & Training System
            </p>
          </div>
        </div>


      </header>

      {/* Main Content Area */}
      <main className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-4 flex-1 flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16 my-auto">
        
        {/* Left Side: Product Showcase & Value Props */}
        <div className="flex-1 max-w-xl text-center lg:text-left space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-theme-primary/10 border border-cyan-500/25 text-theme-accent text-xs font-mono font-semibold">
            <Zap className="w-3.5 h-3.5 text-theme-primary" />
            <span>Multi-User Isolated Workspaces</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-theme-text tracking-tight leading-[1.15]">
            Master Your Routine. <br />
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Elevate Your Discipline.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-theme-textSecondary leading-relaxed font-sans max-w-lg mx-auto lg:mx-0">
            A dashboard built for martial artists, athletes, and high achievers. Track your daily habits, log training reflections, and watch your monthly consistency soar.
          </p>

          {/* Feature Highlights Grid */}
          <div className="grid grid-cols-2 gap-3 pt-2 max-w-md mx-auto lg:mx-0 text-left">
            <div className="p-3 rounded-xl bg-theme-card/80 border border-theme-border flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-theme-primary/10 text-theme-primary flex-shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-theme-text leading-tight">Zero-Gap Matrix</p>
                <p className="text-[10px] text-theme-textMuted font-mono">1-Click synchronized grid</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-theme-card/80 border border-theme-border flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 flex-shrink-0">
                <Flame className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-theme-text leading-tight">Streak Tracker</p>
                <p className="text-[10px] text-theme-textMuted font-mono">Real-time motivation</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-theme-card/80 border border-theme-border flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 flex-shrink-0">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-theme-text leading-tight">Daily Notes Log</p>
                <p className="text-[10px] text-theme-textMuted font-mono">Reflections & training</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-theme-card/80 border border-theme-border flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 flex-shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-theme-text leading-tight">100% Private</p>
                <p className="text-[10px] text-theme-textMuted font-mono">Isolated user storage</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Dedicated Auth Card */}
        <div className="w-full max-w-md bg-theme-card/90 backdrop-blur-xl border border-theme-borderLight rounded-2xl shadow-2xl overflow-hidden relative">
          {/* Top Accent Gradient Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />

          {/* Card Header & Tab Switcher */}
          <div className="p-6 pb-0">
            <div className="flex border-b border-theme-border bg-theme-cardElevated rounded-xl p-1">
              <button
                type="button"
                onClick={() => {
                  setTab('login');
                  setError('');
                }}
                className={`flex-1 py-2 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all ${
                  tab === 'login'
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-theme-text shadow-md'
                    : 'text-theme-textMuted hover:text-theme-text'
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
                className={`flex-1 py-2 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all ${
                  tab === 'register'
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-theme-text shadow-md'
                    : 'text-theme-textMuted hover:text-theme-text'
                }`}
              >
                Create Account
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-medium animate-in fade-in duration-150">
                {error}
              </div>
            )}

            {tab === 'register' && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-theme-textSecondary mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Hunter"
                    required
                    className="w-full bg-theme-cardElevated border border-theme-borderLight focus:border-theme-primary rounded-xl pl-10 pr-4 py-2.5 text-sm text-theme-text placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-theme-primary transition-colors"
                  />
                  <UserIcon className="w-4 h-4 text-theme-textMuted absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-theme-textSecondary mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="athlete@example.com"
                  required
                  className="w-full bg-theme-cardElevated border border-theme-borderLight focus:border-theme-primary rounded-xl pl-10 pr-4 py-2.5 text-sm text-theme-text placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-theme-primary transition-colors"
                />
                <Mail className="w-4 h-4 text-theme-textMuted absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-theme-textSecondary mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-theme-cardElevated border border-theme-borderLight focus:border-theme-primary rounded-xl pl-10 pr-10 py-2.5 text-sm text-theme-text placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-theme-primary font-mono transition-colors"
                />
                <Lock className="w-4 h-4 text-theme-textMuted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-theme-textMuted hover:text-theme-textSecondary"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {tab === 'register' && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-theme-textSecondary mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full bg-theme-cardElevated border border-theme-borderLight focus:border-theme-primary rounded-xl pl-10 pr-4 py-2.5 text-sm text-theme-text placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-theme-primary font-mono transition-colors"
                  />
                  <Lock className="w-4 h-4 text-theme-textMuted absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-theme-text font-mono font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 pt-3 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>
                {isLoading 
                  ? 'Please wait...' 
                  : (tab === 'login' ? 'Enter Tracker Dashboard' : 'Create Account & Enter')}
              </span>
              {!isLoading && <ArrowRight className="w-4 h-4" />}
            </button>


          </form>

          {/* Footer Note */}
          <div className="px-6 py-3.5 border-t border-theme-border bg-theme-surfaceLight text-center">
            <p className="text-[11px] text-theme-textMuted flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-theme-primary" />
              <span>Multi-user encrypted browser sandbox. 100% private.</span>
            </p>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="relative z-10 max-w-7xl mx-auto w-full px-6 py-4 text-center text-xs text-theme-textMuted font-mono">
        Daily Habit Tracker Dashboard • Built for Athletes & High Performers Around the World
      </footer>
    </div>
  );
};
