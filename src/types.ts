export enum CourseLevel {
  BEGINNER = "Beginner",
  ELEMENTARY = "Elementary",
  INTERMEDIATE = "Intermediate",
  UPPER_INTERMEDIATE = "Upper Intermediate",
  ADVANCED = "Advanced",
  EXPERT = "Expert",
  WORSHIP_MASTERY = "Worship Keyboard Mastery",
}

export interface Lesson {
  id: string;
  level: CourseLevel;
  title: string;
  category: "Theory" | "Technique" | "Ear Training" | "Rhythm" | "Performance";
  description: string;
  contentMarkdown: string;
  xpReward: number;
  unlockedAtXp?: number;
  durationMinutes: number;
  quiz?: QuizQuestion[];
  interactiveGoal?: InteractiveKeyboardGoal;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface InteractiveKeyboardGoal {
  type: "scale" | "chord" | "rhythm" | "ear";
  targetNotes: number[]; // MIDI note numbers
  sequence?: number[]; // Order of notes
  prompt: string;
  tempo?: number;
}

export interface PracticeSong {
  title: string;
  chords: string;
  notes: string; // performance / learning notes/tips
  tempo?: number; // BPM
  timeSignature?: string; // e.g., "4/4" or "6/8"
  difficulty?: "Beginner" | "Intermediate" | "Advanced";
}

export interface ScaleDefinition {
  name: string; // e.g., "C Major"
  type: "Major" | "Natural Minor" | "Harmonic Minor" | "Melodic Minor" | "Pentatonic" | "Blues" | "Chromatic" | "Church Mode" | "Jazz";
  root: string; // "C", "G", etc.
  intervals: number[]; // Semitone steps from root, e.g. [0, 2, 4, 5, 7, 9, 11, 12]
  notes: string[]; // e.g. ["C", "D", "E", "F", "G", "A", "B", "C"]
  formula: string; // e.g. "W - W - H - W - W - W - H"
  fingerings: {
    rightHand: number[]; // finger numbers, e.g., [1, 2, 3, 1, 2, 3, 4, 5]
    leftHand: number[];  // e.g., [5, 4, 3, 2, 1, 3, 2, 1]
  };
  keySignature: string; // e.g., "No sharps or flats"
  circleOfFifthsPos: number; // position on circle (-6 to +6)
  description: string;
  worshipApplication: string;
  exampleSongs: string[];
  practiceSongs?: PracticeSong[];
}

export interface ChordDefinition {
  name: string; // e.g., "C Major"
  category: string; // "Major" | "Minor" | "Seventh" | "Ninth" | "Suspended" | "Gospel Voicing" | "Worship Voicing" etc.
  root: string;
  formula: string; // e.g. "1 - 3 - 5"
  notes: string[]; // e.g. ["C", "E", "G"]
  midiOffsets: number[]; // e.g. [0, 4, 7]
  intervals: string[]; // e.g. ["Major Third", "Perfect Fifth"]
  fingerings: {
    rightHand: number[];
    leftHand: number[];
  };
  inversions: {
    name: string;
    notes: string[];
    midiOffsets: number[];
  }[];
  worshipApplication: string;
  gospelApplication: string;
  description: string;
  exampleSongs: string[];
  practiceSongs?: PracticeSong[];
}

export interface SongDefinition {
  id: string;
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  artist?: string;
  key: string;
  tempo: number;
  timeSignature: string;
  chordsUsed: string[];
  lyricsAndChords: {
    section: string; // e.g., "Verse 1", "Chorus"
    lines: {
      lyrics: string;
      chords: { chord: string; charIndex: number }[];
    }[];
  }[];
  melodyMidi?: { note: number; duration: number; delay: number }[]; // for animated sheet-music
  description: string;
  worshipTip: string;
}

export interface UserProgress {
  xp: number;
  level: number;
  completedLessons: string[]; // lesson IDs
  masteredScales: string[]; // scale names
  masteredChords: string[]; // chord names
  masteredSongs: string[]; // song IDs
  streak: number;
  lastPracticeDate: string; // YYYY-MM-DD
  totalPracticeSeconds: number;
  badges: string[]; // badge IDs
  dailyGoalMinutes: number;
  recordedMelodies: { name: string; timestamp: string; notes: { note: number; time: number; duration: number }[] }[];
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  xpReward: number;
  unlockedAt: string | null;
}
