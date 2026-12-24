import { useMemo, useState } from 'react';
import {
  CHAPTERS,
  TOTAL_FLASHCARDS,
  TOTAL_QUIZ_QUESTIONS,
  buildMockExamQuestions,
} from '../data/chapters';
import { ChapterProgress, StudyState } from '../types/study';
import { FlashcardDeck } from './FlashcardDeck';
import { EnrichedQuizQuestion, QuizEngine } from './QuizEngine';

interface PracticeViewProps {
  state: StudyState;
  onQuizComplete: (
    chapterId: string | 'mock',
    modeLabel: string,
    score: number,
    total: number,
    answeredByChapter: Record<string, { missed: string[] }>,
  ) => void;
  onRateCard: (chapterId: string, cardId: string, status: 'known' | 'learning') => void;
}

export function PracticeView({
  state,
  onQuizComplete,
  onRateCard,
}: PracticeViewProps) {
  const [tab, setTab] = useState<'quizzes' | 'flashcards'>('quizzes');
  const [activeQuiz, setActiveQuiz] = useState<{
    title: string;
    subtitle: string;
    chapterId: string | 'mock';
    questions: EnrichedQuizQuestion[];
  } | null>(null);
  const [flashcardChapterId, setFlashcardChapterId] = useState<string>('all');

  const allMissedIds = Object.values(state.progress).flatMap(
    (p) => p.missedQuestionIds ?? [],
  );

  const launchMock = (mode: 'full-mock' | 'clinical' | 'anatomy' | 'missed') => {
    const labelMap = {
      'full-mock': 'Regional Mock Exam',
      clinical: 'Clinical Vignette Drill',
      anatomy: 'Neuroanatomy Practical',
      missed: 'Missed Questions Review',
    };
    const count = mode === 'full-mock' ? 20 : 12;
    const questions = buildMockExamQuestions(mode, allMissedIds, count);
    setActiveQuiz({
      title: labelMap[mode],
      subtitle: 'Irvine Brain Bee Format',
      chapterId: 'mock',
      questions,
    });
  };

  const launchChapterQuiz = (chapterId: string) => {
    const ch = CHAPTERS.find((c) => c.id === chapterId);
    if (!ch) return;
    setActiveQuiz({
      title: `Chapter ${ch.number}: ${ch.title}`,
      subtitle: ch.part,
      chapterId: ch.id,
      questions: ch.quiz.map((q) => ({
        ...q,
        chapterId: ch.id,
        chapterNumber: ch.number,
        chapterTitle: ch.title,
      })),
    });
  };

  if (activeQuiz) {
    return (
      <div className="max-w-3xl mx-auto">
        <QuizEngine
          title={activeQuiz.title}
          subtitle={activeQuiz.subtitle}
          questions={activeQuiz.questions}
          onComplete={(res) =>
            onQuizComplete(
              activeQuiz.chapterId,
              activeQuiz.title,
              res.score,
              res.total,
              res.answeredByChapter,
            )
          }
          onExit={() => setActiveQuiz(null)}
        />
      </div>
    );
  }

  // Flashcards source
  const cardOwnerMap = useMemo(() => {
    const map = new Map<string, string>();
    CHAPTERS.forEach((ch) =>
      ch.flashcards.forEach((c) => map.set(c.id, ch.id)),
    );
    return map;
  }, []);

  const deckCards = useMemo(
    () =>
      flashcardChapterId === 'all'
        ? CHAPTERS.flatMap((ch) => ch.flashcards)
        : CHAPTERS.find((ch) => ch.id === flashcardChapterId)?.flashcards ?? [],
    [flashcardChapterId],
  );

  const mergedCardStatus: Record<string, 'known' | 'learning'> = {};
  Object.values(state.progress).forEach((p: ChapterProgress) => {
    Object.assign(mergedCardStatus, p.cardStatus ?? {});
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--gm-border)] pb-6">
        <div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[var(--gm-ink)] heading-serif">
            Practice & Review
          </h1>
          <p className="mt-2 text-sm text-[var(--gm-ink-3)] tabular-nums">
            {TOTAL_QUIZ_QUESTIONS} competition questions · {TOTAL_FLASHCARDS} flashcards across 18 chapters
          </p>
        </div>
        <div className="flex items-center border border-[var(--gm-border)] bg-[var(--gm-surface)] p-1">
          <button
            onClick={() => setTab('quizzes')}
            className={`px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              tab === 'quizzes'
                ? 'bg-[var(--gm-accent)] text-[var(--gm-accent-ink)]'
                : 'text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)]'
            }`}
          >
            Quizzes
          </button>
          <button
            onClick={() => setTab('flashcards')}
            className={`px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              tab === 'flashcards'
                ? 'bg-[var(--gm-accent)] text-[var(--gm-accent-ink)]'
                : 'text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)]'
            }`}
          >
            Flashcards
          </button>
        </div>
      </div>

      {tab === 'quizzes' ? (
        <div className="space-y-10">
          {/* Contest Mock Formats */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-[var(--gm-ink)] heading-serif">
              Competition Exam Modes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="border border-[var(--gm-border)] bg-[var(--gm-surface)] p-5 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs text-[var(--gm-ink-muted)] tabular-nums">20 questions · Mixed</p>
                  <h3 className="mt-1 text-base font-semibold text-[var(--gm-ink)]">
                    Regional Mock Exam
                  </h3>
                  <p className="mt-1.5 text-xs text-[var(--gm-ink-3)] leading-relaxed">
                    Randomized cross-chapter exam matching the written round scope.
                  </p>
                </div>
                <button
                  onClick={() => launchMock('full-mock')}
                  className="w-full py-2 text-xs font-medium bg-[var(--gm-accent)] text-[var(--gm-accent-ink)] hover:bg-[var(--gm-accent-hover)] transition-colors"
                >
                  Start exam
                </button>
              </div>

              <div className="border border-[var(--gm-border)] bg-[var(--gm-surface)] p-5 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs text-[var(--gm-ink-muted)] tabular-nums">12 questions · Cases</p>
                  <h3 className="mt-1 text-base font-semibold text-[var(--gm-ink)]">
                    Clinical Vignettes
                  </h3>
                  <p className="mt-1.5 text-xs text-[var(--gm-ink-3)] leading-relaxed">
                    Patient diagnosis practice modeled on the Brain Bee clinical round.
                  </p>
                </div>
                <button
                  onClick={() => launchMock('clinical')}
                  className="w-full py-2 text-xs font-medium border border-[var(--gm-border-strong)] text-[var(--gm-ink)] hover:bg-[var(--gm-accent)] hover:text-[var(--gm-accent-ink)] transition-colors"
                >
                  Start drill
                </button>
              </div>

              <div className="border border-[var(--gm-border)] bg-[var(--gm-surface)] p-5 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs text-[var(--gm-ink-muted)] tabular-nums">12 questions · Structure</p>
                  <h3 className="mt-1 text-base font-semibold text-[var(--gm-ink)]">
                    Neuroanatomy Set
                  </h3>
                  <p className="mt-1.5 text-xs text-[var(--gm-ink-3)] leading-relaxed">
                    Focused recall on pathways, nuclei, lobes, and cranial structures.
                  </p>
                </div>
                <button
                  onClick={() => launchMock('anatomy')}
                  className="w-full py-2 text-xs font-medium border border-[var(--gm-border-strong)] text-[var(--gm-ink)] hover:bg-[var(--gm-accent)] hover:text-[var(--gm-accent-ink)] transition-colors"
                >
                  Start drill
                </button>
              </div>

              <div className="border border-[var(--gm-border)] bg-[var(--gm-surface)] p-5 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs text-[var(--gm-ink-muted)] tabular-nums">
                    {allMissedIds.length} saved to review
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-[var(--gm-ink)]">
                    Missed Questions
                  </h3>
                  <p className="mt-1.5 text-xs text-[var(--gm-ink-3)] leading-relaxed">
                    Retry questions you missed in previous chapter or mock quizzes.
                  </p>
                </div>
                <button
                  onClick={() => launchMock('missed')}
                  disabled={allMissedIds.length === 0}
                  className="w-full py-2 text-xs font-medium border border-[var(--gm-border)] text-[var(--gm-ink)] disabled:opacity-40 hover:border-[var(--gm-border-strong)] transition-colors"
                >
                  {allMissedIds.length === 0 ? 'None missed yet' : 'Review missed'}
                </button>
              </div>
            </div>
          </section>

          {/* Per-chapter quiz table */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-[var(--gm-ink)] heading-serif">
              Chapter Quizzes
            </h2>
            <div className="overflow-x-auto bg-[var(--gm-surface)] border border-[var(--gm-border)]">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[var(--gm-border-strong)] text-xs text-[var(--gm-ink-3)]">
                    <th className="py-3 px-4 font-medium">Chapter</th>
                    <th className="py-3 px-4 font-medium hidden sm:table-cell">Part</th>
                    <th className="py-3 px-4 font-medium tabular-nums">Best Score</th>
                    <th className="py-3 px-4 font-medium tabular-nums hidden md:table-cell">Attempts</th>
                    <th className="py-3 px-4 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--gm-border)]">
                  {CHAPTERS.map((ch) => {
                    const p = state.progress[ch.id];
                    const hasScore = p?.quizBestScore !== undefined && p?.quizBestTotal;
                    return (
                      <tr key={ch.id} className="hover:bg-[var(--gm-hover)]">
                        <td className="py-3 px-4 font-medium text-[var(--gm-ink)]">
                          <span className="font-mono text-xs text-[var(--gm-ink-muted)] mr-2 tabular-nums">
                            {String(ch.number).padStart(2, '0')}
                          </span>
                          {ch.title}
                        </td>
                        <td className="py-3 px-4 text-xs text-[var(--gm-ink-muted)] hidden sm:table-cell">
                          {ch.part}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs tabular-nums text-[var(--gm-ink-2)]">
                          {hasScore
                            ? `${p.quizBestScore}/${p.quizBestTotal} (${Math.round(
                                (p.quizBestScore! / p.quizBestTotal!) * 100,
                              )}%)`
                            : 'Not taken'}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs tabular-nums text-[var(--gm-ink-muted)] hidden md:table-cell">
                          {p?.quizAttempts ?? 0}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => launchChapterQuiz(ch.id)}
                            className="text-xs font-medium underline underline-offset-4 text-[var(--gm-ink)] hover:text-[var(--gm-ink-3)] whitespace-nowrap"
                          >
                            {hasScore ? 'Retake' : 'Start quiz'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Recent Mock History */}
          {state.mockExamHistory.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-[var(--gm-ink)] heading-serif">
                Recent Exam History
              </h2>
              <div className="divide-y divide-[var(--gm-border)] border-t border-b border-[var(--gm-border)] bg-[var(--gm-surface)]">
                {state.mockExamHistory.slice(0, 6).map((h, i) => (
                  <div
                    key={`${h.date}-${i}`}
                    className="flex items-center justify-between px-4 py-3 text-sm"
                  >
                    <span className="text-[var(--gm-ink)]">{h.mode}</span>
                    <span className="font-mono text-xs text-[var(--gm-ink-3)] tabular-nums">
                      {h.score}/{h.total} ({Math.round((h.score / h.total) * 100)}%) ·{' '}
                      {new Date(h.date).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-3 text-xs text-[var(--gm-ink-3)]">
              <span>Deck</span>
              <select
                value={flashcardChapterId}
                onChange={(e) => setFlashcardChapterId(e.target.value)}
                className="px-3 py-2 text-sm border border-[var(--gm-border)] bg-[var(--gm-surface)] text-[var(--gm-ink)] focus:border-[var(--gm-border-strong)] outline-none"
              >
                <option value="all">All 18 chapters ({TOTAL_FLASHCARDS} cards)</option>
                {CHAPTERS.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    Ch. {ch.number}: {ch.title} ({ch.flashcards.length})
                  </option>
                ))}
              </select>
            </label>
          </div>

          <FlashcardDeck
            title={
              flashcardChapterId === 'all'
                ? 'Full Syllabus Deck'
                : `Chapter ${
                    CHAPTERS.find((c) => c.id === flashcardChapterId)?.number ?? ''
                  }`
            }
            cards={deckCards}
            cardStatus={mergedCardStatus}
            onRateCard={(cardId, status) => {
              const owner = cardOwnerMap.get(cardId);
              if (owner) onRateCard(owner, cardId, status);
            }}
          />
        </div>
      )}
    </div>
  );
}
