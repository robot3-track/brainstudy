export type AppView = 'home' | 'chapters' | 'atlas' | 'practice' | 'notes';

export type Model3DMode = 'brain' | 'neuron' | 'sagittal';

export type DiagramId =
  | 'lobes-map'
  | 'action-potential'
  | 'synapse'
  | 'visual-pathway'
  | 'auditory-pathway'
  | 'motor-loop'
  | 'memory-ltp'
  | 'prefrontal-language'
  | 'neurodevelopment'
  | 'adolescent-remodeling'
  | 'aging-reserve'
  | 'sleep-hypnogram'
  | 'hpa-axis'
  | 'childhood-circuits'
  | 'psychiatric-networks'
  | 'dopamine-reward'
  | 'stroke-injury'
  | 'neurodegeneration'
  | 'imaging-methods'
  | 'translational-pipeline'
  | 'neuroethics-overview';

export interface ChapterSection {
  heading: string;
  body: string;
  points?: string[];
}

export interface KeyTerm {
  term: string;
  definition: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: 'Core Concept' | 'Anatomy' | 'Clinical Vignette' | 'Mechanism';
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  category?: string;
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  part: string;
  partNumber: number;
  summary: string;
  readMinutes: number;
  competitionFocus: string;
  diagramId: DiagramId;
  secondaryDiagramId?: DiagramId;
  atlasMode: Model3DMode;
  atlasHighlightId?: string;
  sections: ChapterSection[];
  keyTerms: KeyTerm[];
  contestNote: string;
  quiz: QuizQuestion[];
  flashcards: Flashcard[];
}

export interface ChapterProgress {
  read: boolean;
  lastVisited?: string;
  quizBestScore?: number;
  quizBestTotal?: number;
  quizAttempts: number;
  lastQuizDate?: string;
  missedQuestionIds: string[];
  cardStatus: Record<string, 'known' | 'learning'>;
}

export interface StudyNote {
  id: string;
  title: string;
  chapterId: string; // 'general' or chapter id like 'ch-01'
  content: string;
  tags: string[];
  sourceFileName?: string;
  fileType?: 'text' | 'markdown' | 'csv' | 'json' | 'manual' | 'attachment';
  attachmentDataUrl?: string;
  attachmentMime?: string;
  attachmentSize?: number;
  createdAt: string;
  updatedAt: string;
}

export type HomeModuleId =
  | 'overview'
  | 'continue'
  | 'pinned'
  | 'atlas-preview'
  | 'mastery'
  | 'notes-recent';

export interface HomeModuleConfig {
  id: HomeModuleId;
  label: string;
  visible: boolean;
}

export interface PersonalizationConfig {
  studentName: string;
  targetExamDate: string; // YYYY-MM-DD or ''
  targetExamLabel: string;
  dailyGoalItems: number;
  theme: 'dark' | 'light';
  headingFont: 'serif' | 'sans';
  readingSize: 'standard' | 'large';
  density: 'comfortable' | 'compact';
  pinnedChapterIds: string[];
  modules: HomeModuleConfig[];
}

export interface LessonHighlight {
  id: string;
  chapterId: string;
  sectionHeading: string;
  text: string;
  createdAt: string;
}

export interface StudyState {
  version: number;
  progress: Record<string, ChapterProgress>;
  notes: StudyNote[];
  highlights: LessonHighlight[];
  personalization: PersonalizationConfig;
  lastChapterId: string;
  activityLog: Record<string, number>; // YYYY-MM-DD -> items completed
  mockExamHistory: {
    date: string;
    score: number;
    total: number;
    mode: string;
  }[];
}
