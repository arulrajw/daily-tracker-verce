import React, { useState, useEffect } from 'react';
import { X, BookOpen, Sparkles, Trash2, CheckCircle2, Award } from 'lucide-react';
import { DailyNote, MoodType } from '../../types/notes';
import { MONTH_NAMES } from '../../utils/dates';

interface DailyNoteModalProps {
  isOpen: boolean;
  year: number;
  month: number;
  dayNumber: number;
  existingNote?: DailyNote;
  completedHabitsCount: number;
  totalHabitsCount: number;
  onClose: () => void;
  onSaveNote: (dateKey: string, note: Partial<DailyNote>) => void;
  onDeleteNote: (dateKey: string) => void;
}

const MOODS: { id: MoodType; label: string; icon: string; color: string }[] = [
  { id: 'energetic', label: 'High Energy', icon: '⚡', color: 'text-amber-400 border-amber-400/40 bg-amber-500/10' },
  { id: 'martial_arts', label: 'Martial Arts / Beast', icon: '🥋', color: 'text-rose-400 border-rose-400/40 bg-rose-500/10' },
  { id: 'good', label: 'Great Focus', icon: '🎯', color: 'text-theme-primary border-theme-primary/40 bg-theme-primary/10' },
  { id: 'calm', label: 'Mindful & Calm', icon: '🧘', color: 'text-purple-400 border-purple-400/40 bg-purple-500/10' },
  { id: 'recovery', label: 'Rest & Recovery', icon: '😴', color: 'text-emerald-400 border-emerald-400/40 bg-emerald-500/10' },
];

export const DailyNoteModal: React.FC<DailyNoteModalProps> = ({
  isOpen,
  year,
  month,
  dayNumber,
  existingNote,
  completedHabitsCount,
  totalHabitsCount,
  onClose,
  onSaveNote,
  onDeleteNote,
}) => {
  const dateKey = `${year}-${month.toString().padStart(2, '0')}-${dayNumber.toString().padStart(2, '0')}`;
  const dateObj = new Date(year, month - 1, dayNumber);
  const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'long' });
  const monthName = MONTH_NAMES[month - 1];

  const [text, setText] = useState('');
  const [mood, setMood] = useState<MoodType>('energetic');
  const [workoutNotes, setWorkoutNotes] = useState('');
  const [energyLevel, setEnergyLevel] = useState<number>(4);

  useEffect(() => {
    if (existingNote) {
      setText(existingNote.text || '');
      setMood(existingNote.mood || 'energetic');
      setWorkoutNotes(existingNote.workoutNotes || '');
      setEnergyLevel(existingNote.energyLevel || 4);
    } else {
      setText('');
      setMood('energetic');
      setWorkoutNotes('');
      setEnergyLevel(4);
    }
  }, [existingNote, isOpen, dateKey]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveNote(dateKey, {
      text: text.trim(),
      mood,
      workoutNotes: workoutNotes.trim(),
      energyLevel,
    });
    onClose();
  };

  const handleDelete = () => {
    onDeleteNote(dateKey);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-theme-card border border-theme-borderLight rounded-xl shadow-2xl overflow-hidden">
        {/* Top Header */}
        <div className="bg-gradient-to-r from-theme-primary/20 via-purple-500/20 to-pink-500/20 px-6 py-4 border-b border-theme-borderLight flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-theme-primary/20 text-theme-primary">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-theme-text uppercase tracking-wider">
                  {dayName}, {monthName} {dayNumber}
                </h2>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-theme-cardElevated text-theme-primary border border-theme-borderLight">
                  {year}
                </span>
              </div>
              <p className="text-xs text-theme-textMuted">Daily Reflection & Martial Arts Notes</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-theme-textMuted hover:text-theme-text p-1 rounded-lg hover:bg-theme-cardHeader transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="p-6 space-y-5">
          {/* Day Habit Progress Pill */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-theme-cardElevated border border-theme-borderLight">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-theme-primary" />
              <span className="text-xs font-semibold text-theme-textSecondary font-mono uppercase">
                Habits Completed Today:
              </span>
            </div>
            <span className="font-mono font-bold text-xs text-theme-primary bg-theme-primary/10 px-2.5 py-1 rounded border border-cyan-500/30">
              {completedHabitsCount} / {totalHabitsCount} ({totalHabitsCount > 0 ? Math.round((completedHabitsCount / totalHabitsCount) * 100) : 0}%)
            </span>
          </div>

          {/* Mood / Vibe Selector */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-theme-textSecondary mb-2">
              Today's Energy & Vibe
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {MOODS.map((m) => {
                const isSelected = mood === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMood(m.id)}
                    className={`flex items-center gap-2 p-2.5 rounded-lg border text-xs font-medium transition-all ${
                      isSelected
                        ? `${m.color} ring-1 ring-white/20 scale-[1.02]`
                        : 'bg-theme-cardElevated border-theme-borderLight text-theme-textMuted hover:text-theme-text hover:border-slate-600'
                    }`}
                  >
                    <span className="text-base">{m.icon}</span>
                    <span className="truncate">{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Daily Note Textarea */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-theme-textSecondary mb-1.5">
              Personal Reflection & Notes
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="What went well today? What challenges or breakthroughs did you have?..."
              rows={3}
              className="w-full bg-theme-cardElevated border border-theme-borderLight focus:border-theme-primary rounded-lg p-3 text-sm text-theme-text placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-theme-primary transition-colors resize-none font-sans leading-relaxed"
            />
          </div>

          {/* Martial Arts / Workout Specifics */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-theme-textSecondary mb-1.5 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              <span>Workout & Training Log (Optional)</span>
            </label>
            <input
              type="text"
              value={workoutNotes}
              onChange={(e) => setWorkoutNotes(e.target.value)}
              placeholder="e.g. 5 rounds shadowboxing, 100 pushups, 5km run..."
              className="w-full bg-theme-cardElevated border border-theme-borderLight focus:border-theme-primary rounded-lg px-3.5 py-2 text-xs text-theme-text placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-theme-primary font-sans"
            />
          </div>

          {/* Energy Rating Stars */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-theme-textSecondary">
              Energy Rating:
            </span>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setEnergyLevel(lvl)}
                  className={`w-7 h-7 rounded-md font-mono text-xs font-bold transition-all ${
                    energyLevel >= lvl
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-xs'
                      : 'bg-theme-cardElevated text-theme-textMuted border border-theme-borderLight'
                  }`}
                >
                  ⚡{lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-3 border-t border-theme-borderLight">
            {existingNote ? (
              <button
                type="button"
                onClick={handleDelete}
                className="px-3 py-2 text-xs font-semibold text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 rounded-lg flex items-center gap-1.5 transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-theme-textSecondary hover:text-theme-text bg-theme-cardElevated hover:bg-theme-cardHeader border border-theme-borderLight rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold uppercase tracking-wider text-theme-text bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-lg transition-all shadow-md shadow-cyan-500/25 flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Save Note
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
