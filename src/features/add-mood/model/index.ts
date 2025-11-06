import type { MoodEntry, Mood } from '@/entities/mood/types';
import { storage } from '@/shared/lib/storage';

export const addMood = (mood: Mood, note: string): void => {
  const entry: MoodEntry = {
    id: Date.now().toString(),
    mood,
    note: note.trim(),
    timestamp: Date.now(),
  };
  storage.save(entry);
};