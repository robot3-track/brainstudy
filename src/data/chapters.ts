import { CHAPTERS_PART_1 } from './chaptersPart1';
import { CHAPTERS_PART_2 } from './chaptersPart2';
import { CHAPTERS_PART_3 } from './chaptersPart3';
import { Chapter, QuizQuestion } from '../types/study';

export const CHAPTERS: Chapter[] = [
  ...CHAPTERS_PART_1,
  ...CHAPTERS_PART_2,
  ...CHAPTERS_PART_3,
];

export const SYLLABUS_PARTS = [
  { number: 1, title: 'Introduction to the Brain' },
  { number: 2, title: 'Sensing, Thinking, and Behaving' },
  { number: 3, title: 'Across the Lifespan' },
  { number: 4, title: 'Diseases & Disorders' },
  { number: 5, title: 'Research & Society' },
];

export const TOTAL_QUIZ_QUESTIONS = CHAPTERS.reduce(
  (sum, ch) => sum + ch.quiz.length,
  0,
);

export const TOTAL_FLASHCARDS = CHAPTERS.reduce(
  (sum, ch) => sum + ch.flashcards.length,
  0,
);

export function getChapterById(id: string): Chapter | undefined {
  return CHAPTERS.find((c) => c.id === id);
}

export function buildMockExamQuestions(
  mode: 'full-mock' | 'clinical' | 'anatomy' | 'missed',
  missedIds: string[] = [],
  count = 20,
): (QuizQuestion & { chapterId: string; chapterNumber: number; chapterTitle: string })[] {
  const pool = CHAPTERS.flatMap((ch) =>
    ch.quiz.map((q) => ({
      ...q,
      chapterId: ch.id,
      chapterNumber: ch.number,
      chapterTitle: ch.title,
    })),
  );

  let filtered = pool;
  if (mode === 'clinical') {
    filtered = pool.filter((q) => q.category === 'Clinical Vignette');
  } else if (mode === 'anatomy') {
    filtered = pool.filter((q) => q.category === 'Anatomy');
  } else if (mode === 'missed') {
    const missedSet = new Set(missedIds);
    filtered = pool.filter((q) => missedSet.has(q.id));
  }

  // Deterministic-feeling shuffle using Math.random
  const copy = [...filtered];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}
