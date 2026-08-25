export type MoodType = 'energetic' | 'martial_arts' | 'good' | 'calm' | 'recovery';

export interface DailyNote {
  dateKey: string; // 'YYYY-MM-DD'
  text: string;
  mood?: MoodType;
  workoutNotes?: string;
  energyLevel?: number; // 1 to 5
  updatedAt?: string;
}

export type DailyNotesMap = Record<string, DailyNote>;
