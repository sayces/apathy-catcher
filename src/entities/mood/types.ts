export type Mood = "happy" | "sad" | "angry" | "neutral" | "tired";

export interface MoodEntry {
  id: string;
  mood: Mood;
  note: string;
  timestamp: number;
}

export const MOOD_EMOJIS: Record<Mood, string> = {
  happy: "😊",
  sad: "😢",
  angry: "😤",
  neutral: "😐",
  tired: "😴",
};