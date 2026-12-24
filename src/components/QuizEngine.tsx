import { useState } from 'react';
import { ArrowRight, Check, RotateCcw, X } from 'lucide-react';
import { QuizQuestion } from '../types/study';

export type EnrichedQuizQuestion = QuizQuestion & {
  chapterId?: string;
  chapterNumber?: number;
  chapterTitle?: string;
};

interface QuizEngineProps {
  title: string;
  subtitle?: string;
  questions: EnrichedQuizQuestion[];
  onComplete: (result: {
    score: number;
    total: number;
    missedIds: string[];
    answeredByChapter: Record<string, { missed: string[] }>;
  }) => void;
  onExit?: () => void;
}

export function QuizEngine({
  title,
  subtitle,
  questions,
  onComplete,
  onExit,
}: QuizEngineProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  if (questions.length === 0) {
    return (
      <div className="border border-[var(--gm-border)] bg-[var(--gm-surface)] p-8 text-center">
        <p className="text-sm font-medium text-[var(--gm-ink)]">No questions in this quiz set.</p>
        {onExit && (
          <button
            onClick={onExit}
            className="mt-4 px-4 py-2 text-xs font-medium border border-[var(--gm-border-strong)] text-[var(--gm-ink)] hover:bg-[var(--gm-accent)] hover:text-[var(--gm-accent-ink)] transition-colors"
          >
            Back
          </button>
        )}
      </div>
    );
  }

  const current = questions[index];
  const isAnswered = selected !== null;
  const isCorrect = selected === current.correctIndex;

  const handleSelect = (optIdx: number) => {
    if (isAnswered) return;
    setSelected(optIdx);
    setAnswers((prev) => ({ ...prev, [current.id]: optIdx }));
  };

  const handleNext = () => {
    if (index < questions.length - 1) {
      setIndex((i) => i + 1);
      setSelected(null);
    } else {
      // Calculate final result
      const finalAnswers = { ...answers };
      let score = 0;
      const missedIds: string[] = [];
      const answeredByChapter: Record<string, { missed: string[] }> = {};

      questions.forEach((q) => {
        const chKey = q.chapterId ?? 'default';
        if (!answeredByChapter[chKey]) answeredByChapter[chKey] = { missed: [] };
        if (finalAnswers[q.id] === q.correctIndex) {
          score++;
        } else {
          missedIds.push(q.id);
          answeredByChapter[chKey].missed.push(q.id);
        }
      });

      setFinished(true);
      onComplete({
        score,
        total: questions.length,
        missedIds,
        answeredByChapter,
      });
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setAnswers({});
    setFinished(false);
  };

  if (finished) {
    const score = questions.reduce(
      (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
      0,
    );
    const pct = Math.round((score / questions.length) * 100);
    const missedQuestions = questions.filter((q) => answers[q.id] !== q.correctIndex);

    return (
      <div className="border border-[var(--gm-border)] bg-[var(--gm-surface)] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--gm-border)] pb-5">
          <div>
            <p className="text-xs text-[var(--gm-ink-muted)]">{title} · Completed</p>
            <h3 className="mt-1 text-2xl sm:text-3xl font-semibold text-[var(--gm-ink)] heading-serif">
              {score} of {questions.length} correct
            </h3>
          </div>
          <div className="font-mono text-2xl font-medium text-[var(--gm-ink)] tabular-nums">
            {pct}%
          </div>
        </div>

        {/* Simple monochrome bar */}
        <div className="w-full h-1.5 bg-[var(--gm-surface-elev)] overflow-hidden">
          <div
            className="h-full bg-[var(--gm-accent)] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        {missedQuestions.length > 0 ? (
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-[var(--gm-ink)]">
              Review missed questions ({missedQuestions.length})
            </h4>
            <div className="divide-y divide-[var(--gm-border)] border-t border-b border-[var(--gm-border)]">
              {missedQuestions.map((q) => (
                <div key={q.id} className="py-4 space-y-1.5">
                  <p className="text-sm font-medium text-[var(--gm-ink)]">{q.prompt}</p>
                  <p className="text-xs text-[var(--gm-ink-3)]">
                    Correct answer: <span className="font-medium text-[var(--gm-ink)]">{q.options[q.correctIndex]}</span>
                  </p>
                  <p className="text-xs text-[var(--gm-ink-muted)] leading-relaxed">{q.explanation}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-sm text-[var(--gm-ink-2)]">
            Perfect score on this set. Every question was answered accurately.
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={handleRestart}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[var(--gm-accent)] text-[var(--gm-accent-ink)] hover:bg-[var(--gm-accent-hover)] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Retake quiz
          </button>
          {onExit && (
            <button
              onClick={onExit}
              className="px-4 py-2.5 text-xs font-medium border border-[var(--gm-border)] text-[var(--gm-ink)] hover:border-[var(--gm-border-strong)] transition-colors whitespace-nowrap"
            >
              Done
            </button>
          )}
        </div>
      </div>
    );
  }

  const letters = ['A', 'B', 'C', 'D'];

  return (
    <div className="border border-[var(--gm-border)] bg-[var(--gm-surface)] p-6 sm:p-8 space-y-6">
      {/* Header metadata line (zero pills) */}
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--gm-border)] pb-4">
        <div className="space-y-0.5">
          <p className="text-xs text-[var(--gm-ink-muted)]">
            {title}
            {subtitle ? ` · ${subtitle}` : ''} · {current.category}
            {current.chapterNumber ? ` · Ch. ${current.chapterNumber}` : ''}
          </p>
          <div className="w-36 sm:w-48 h-1 bg-[var(--gm-surface-elev)] mt-2">
            <div
              className="h-full bg-[var(--gm-accent)] transition-all duration-200"
              style={{ width: `${((index + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-[var(--gm-ink-3)] tabular-nums">
            {index + 1} / {questions.length}
          </span>
          {onExit && (
            <button
              onClick={onExit}
              className="text-xs text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)] underline underline-offset-4 whitespace-nowrap"
            >
              Exit
            </button>
          )}
        </div>
      </div>

      {/* Question prompt */}
      <h3 className="text-lg sm:text-xl font-medium text-[var(--gm-ink)] leading-snug">
        {current.prompt}
      </h3>

      {/* Options */}
      <div className="space-y-2.5">
        {current.options.map((opt, optIdx) => {
          const picked = selected === optIdx;
          const isRight = optIdx === current.correctIndex;

          let style = 'border-[var(--gm-border)] bg-[var(--gm-surface-alt)] text-[var(--gm-ink)] hover:border-[var(--gm-border-strong)]';
          if (isAnswered) {
            if (isRight) {
              style = 'border-[var(--gm-border-strong)] bg-[var(--gm-accent)] text-[var(--gm-accent-ink)]';
            } else if (picked && !isRight) {
              style = 'border-[var(--gm-ink-muted)] bg-[var(--gm-surface)] text-[var(--gm-ink-muted)] line-through';
            } else {
              style = 'border-[var(--gm-border)] bg-[var(--gm-surface)] text-[var(--gm-ink-muted)]';
            }
          }

          return (
            <button
              key={opt}
              onClick={() => handleSelect(optIdx)}
              disabled={isAnswered}
              className={`w-full text-left px-4 py-3.5 border transition-colors flex items-start justify-between gap-4 min-h-[48px] ${style}`}
            >
              <span className="flex items-start gap-3">
                <span className="font-mono text-xs mt-0.5 shrink-0 opacity-75">
                  {letters[optIdx]}.
                </span>
                <span className="text-sm leading-relaxed">{opt}</span>
              </span>
              {isAnswered && isRight && (
                <span className="flex items-center gap-1 text-[11px] font-medium shrink-0 mt-0.5 whitespace-nowrap">
                  <Check className="w-3.5 h-3.5" />
                  Correct
                </span>
              )}
              {isAnswered && picked && !isRight && (
                <span className="flex items-center gap-1 text-[11px] font-medium shrink-0 mt-0.5 whitespace-nowrap no-underline">
                  <X className="w-3.5 h-3.5" />
                  Incorrect
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation & Next */}
      {isAnswered && (
        <div className="pt-4 border-t border-[var(--gm-border)] space-y-4">
          <div>
            <p className="text-xs font-semibold text-[var(--gm-ink)]">
              {isCorrect ? 'Correct' : 'Incorrect'} — Explanation
            </p>
            <p className="mt-1 text-sm text-[var(--gm-ink-2)] leading-relaxed">
              {current.explanation}
            </p>
          </div>
          <button
            onClick={handleNext}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[var(--gm-accent)] text-[var(--gm-accent-ink)] hover:bg-[var(--gm-accent-hover)] transition-colors whitespace-nowrap"
          >
            {index < questions.length - 1 ? 'Next question' : 'View summary'}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
