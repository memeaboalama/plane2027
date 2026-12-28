export type MoodType = 'radiant' | 'calm' | 'focused' | 'grateful' | 'inspired' | 'tired';

export type TaskPriority = 'high' | 'medium' | 'low';

export type TaskPeriod = 'morning' | 'afternoon' | 'evening';

export interface DailyTask {
  id: string;
  text: string;
  done: boolean;
  priority: TaskPriority;
  period?: TaskPeriod;
  time?: string;
}

export interface Appointment {
  id: string;
  time: string;
  title: string;
  location?: string;
  category: 'work' | 'personal' | 'health' | 'creative';
}

export interface Stroke {
  points: { x: number; y: number }[];
  color: string;
  width: number;
}

export interface StickerItem {
  id: string;
  emoji: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  scale: number;
  rotation: number;
}

export interface PhotoMemory {
  id: string;
  dataUrl: string;
  caption: string;
  x?: number;
  y?: number;
  rotation?: number;
}

export interface DayEntry {
  date: string; // YYYY-MM-DD in 2027
  intention: string;
  mood: MoodType;
  tasks: DailyTask[];
  appointments: Appointment[];
  habits: Record<string, boolean>;
  waterCups: number; // 0..10
  sleepHours: number; // 0..14
  sleepQuality: number; // 1..5
  workout: {
    done: boolean;
    type: string;
    minutes: number;
  };
  meals: {
    breakfast: string;
    lunch: string;
    dinner: string;
    snacks: string;
  };
  journal: string;
  gratitude: [string, string, string];
  dailyWin: string;
  strokes: Stroke[];
  stickers: StickerItem[];
  photos: PhotoMemory[];
}

export interface HabitDefinition {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

export interface WeeklyMilestone {
  week: number; // 1..12 within cycle
  text: string;
  done: boolean;
}

export interface TwelveWeekGoal {
  id: string;
  cycle: 1 | 2 | 3 | 4; // 4 cycles of 12 weeks in 2027
  title: string;
  category: string;
  progress: number; // 0..100
  milestones: WeeklyMilestone[];
}

export interface VisionItem {
  id: string;
  title: string;
  category: 'career' | 'health' | 'relationships' | 'travel' | 'spiritual' | 'finance';
  description: string;
  color: string;
  pinned: boolean;
}

export type ThemeId = 'parchment' | 'midnight' | 'sage' | 'rosewood' | 'ocean' | 'burgundy';
export type FontId = 'cairo' | 'amiri' | 'tajawal';
export type PaperTexture = 'plain' | 'lined' | 'dotted' | 'grid';

export interface PlannerSettings {
  userName: string;
  yearWord: string;
  dayEndTime?: string; // e.g. "22:30"
  theme: ThemeId;
  font: FontId;
  paperTexture: PaperTexture;
}

export interface PlannerData {
  settings: PlannerSettings;
  habits: HabitDefinition[];
  days: Record<string, DayEntry>;
  goals12Week: TwelveWeekGoal[];
  visionBoard: VisionItem[];
}
