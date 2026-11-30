export interface ExampleSentence {
  id: string;
  unitId: string;
  sentence: string;
  korean: string;
  explanation: string;
  breakdown?: {
    subject?: string;
    verb?: string;
    object?: string;
    indirectObject?: string;
    directObject?: string;
    complement?: string;
    modifier?: string;
  };
  tips?: string;
}

export interface QuizQuestion {
  id: string;
  unitId: string;
  type: 'fill-in' | 'multiple-choice' | 'order' | 'identify';
  question: string;
  koreanPrompt?: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface Unit {
  id: string;
  unitNumber: number;
  title: string;
  pattern: string; // e.g. "S + V"
  subtitle: string;
  coreConcept: string;
  detailedPoints: {
    title: string;
    description: string;
    examples?: string[];
  }[];
  keyVerbs: {
    verb: string;
    meaning: string;
    note?: string;
  }[];
  sentences: ExampleSentence[];
  quizzes: QuizQuestion[];
}

export interface Chapter {
  id: string;
  chapterNumber: number;
  title: string;
  part: string;
  description: string;
  quote?: string;
  overviewTable?: {
    form: string;
    pattern: string;
    coreMeaning: string;
    keyVerbs: string;
  }[];
  units: Unit[];
}

export interface BookmarkItem {
  sentenceId: string;
  chapterId: string;
  unitId: string;
  addedAt: number;
}

export interface StudyProgress {
  completedSentences: string[];
  completedQuizzes: string[];
  playbackRate: number; // 0.8, 1.0, 1.2
}

export type VocabLevel = 'elementary' | 'middle' | 'high';

export interface WordItem {
  id: string;
  word: string;
  meaning: string;
  level: VocabLevel;
  partOfSpeech: string;
  exampleSentence: string;
  exampleKorean: string;
}
