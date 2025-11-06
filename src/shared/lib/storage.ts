import type { MoodEntry } from '@/entities/mood/types';

const KEY = 'mood-entries';

export const storage = {
  save(entry: MoodEntry) {
    const all = this.getAll();
    all.push(entry);
    localStorage.setItem(KEY, JSON.stringify(all));
  },

  getAll(): MoodEntry[] {
    const data = localStorage.getItem(KEY);
    return data ? JSON.parse(data) : [];
  },

  clear() {
    localStorage.removeItem(KEY);
  },
};