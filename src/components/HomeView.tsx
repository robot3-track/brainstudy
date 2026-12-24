import { ArrowRight } from 'lucide-react';
import {
  CHAPTERS,
  TOTAL_FLASHCARDS,
  TOTAL_QUIZ_QUESTIONS,
} from '../data/chapters';
import { computeStreak, getTodayKey } from '../lib/storage';
import { AppView, HomeModuleId, StudyState } from '../types/study';
import { BrainViewer3D } from './BrainViewer3D';
import { BRAIN_LOBES_PLATE } from './Diagrams';
import { PWAInstallButton } from './PWAInstallButton';

interface HomeViewProps {
  state: StudyState;
  onOpenChapter: (chapterId: string) => void;
  onNavigate: (view: AppView) => void;
  onOpenCustomize: () => void;
}

export function HomeView({
  state,
  onOpenChapter,
  onNavigate,
  onOpenCustomize,
}: HomeViewProps) {
  const { personalization, progress, notes, activityLog, lastChapterId } = state;
  const headingClass =
    personalization.headingFont === 'serif' ? 'heading-serif' : 'heading-sans';
  const sectionPad = personalization.density === 'compact' ? 'space-y-8' : 'space-y-12';

  const completedChapters = CHAPTERS.filter((c) => progress[c.id]?.read).length;
  const quizzesTaken = Object.values(progress).filter(
    (p) => (p?.quizAttempts ?? 0) > 0,
  ).length;
  const knownCards = Object.values(progress).reduce(
    (sum, p) =>
      sum + Object.values(p?.cardStatus ?? {}).filter((s) => s === 'known').length,
    0,
  );
  const streak = computeStreak(activityLog);
  const todayCount = activityLog[getTodayKey()] ?? 0;

  let countdownText: string | null = null;
  if (personalization.targetExamDate) {
    const target = new Date(`${personalization.targetExamDate}T00:00:00`);
    const now = new Date();
    const diffDays = Math.ceil((target.getTime() - now.setHours(0, 0, 0, 0)) / 86400000);
    if (diffDays > 0)
      countdownText = `${diffDays} days until ${personalization.targetExamLabel || 'competition'}`;
    else if (diffDays === 0)
      countdownText = `Competition day: ${personalization.targetExamLabel || 'Today'}`;
  }

  const lastChapter =
    CHAPTERS.find((c) => c.id === lastChapterId) ?? CHAPTERS[0];
  const pinnedChapters = CHAPTERS.filter((c) =>
    personalization.pinnedChapterIds.includes(c.id),
  );

  const greetingName = personalization.studentName.trim();

  const renderModule = (id: HomeModuleId) => {
    switch (id) {
      case 'overview':
        return (
          <section
            key={id}
            aria-label="Study progress summary"
            className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[var(--gm-border)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--gm-border)]"
          >
            <div className="py-5 pr-4 sm:pr-6">
              <p className="text-xs text-[var(--gm-ink-muted)]">Chapters read</p>
              <p className="mt-1 text-2xl font-semibold text-[var(--gm-ink)] font-mono tabular-nums">
                {completedChapters}
                <span className="text-sm text-[var(--gm-ink-muted)] font-normal"> / 18</span>
              </p>
            </div>
            <div className="py-5 pl-4 sm:px-6">
              <p className="text-xs text-[var(--gm-ink-muted)]">Quizzes taken</p>
              <p className="mt-1 text-2xl font-semibold text-[var(--gm-ink)] font-mono tabular-nums">
                {quizzesTaken}
                <span className="text-sm text-[var(--gm-ink-muted)] font-normal"> / 18</span>
              </p>
            </div>
            <div className="py-5 pr-4 sm:px-6">
              <p className="text-xs text-[var(--gm-ink-muted)]">Cards known</p>
              <p className="mt-1 text-2xl font-semibold text-[var(--gm-ink)] font-mono tabular-nums">
                {knownCards}
                <span className="text-sm text-[var(--gm-ink-muted)] font-normal"> / {TOTAL_FLASHCARDS}</span>
              </p>
            </div>
            <div className="py-5 pl-4 sm:pl-6">
              <p className="text-xs text-[var(--gm-ink-muted)]">
                Today · {streak} day streak
              </p>
              <p className="mt-1 text-2xl font-semibold text-[var(--gm-ink)] font-mono tabular-nums">
                {todayCount}
                <span className="text-sm text-[var(--gm-ink-muted)] font-normal">
                  {' '}
                  / {personalization.dailyGoalItems}
                </span>
              </p>
            </div>
          </section>
        );

      case 'continue': {
        const p = progress[lastChapter.id];
        const bestPct =
          p?.quizBestScore !== undefined && p?.quizBestTotal
            ? Math.round((p.quizBestScore / p.quizBestTotal) * 100)
            : null;
        return (
          <section key={id} className="border-b border-[var(--gm-border)] pb-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs text-[var(--gm-ink-muted)] tabular-nums">
                  Continue reading · Chapter {lastChapter.number}
                  {bestPct !== null ? ` · Best ${bestPct}%` : ''}
                </p>
                <h2 className={`text-2xl font-semibold text-[var(--gm-ink)] ${headingClass}`}>
                  {lastChapter.title}
                </h2>
                <p className="text-sm text-[var(--gm-ink-3)] leading-relaxed">
                  {lastChapter.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenChapter(lastChapter.id)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-medium bg-[var(--gm-accent)] text-[var(--gm-accent-ink)] hover:bg-[var(--gm-accent-hover)] transition-colors whitespace-nowrap shrink-0"
              >
                Open chapter
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </section>
        );
      }

      case 'pinned':
        return (
          <section key={id} className="space-y-4">
            <div className="flex items-baseline justify-between border-b border-[var(--gm-border)] pb-2">
              <h2 className={`text-lg font-semibold text-[var(--gm-ink)] ${headingClass}`}>
                Pinned chapters
              </h2>
              <button
                type="button"
                onClick={onOpenCustomize}
                className="text-xs text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)] underline underline-offset-4"
              >
                Edit
              </button>
            </div>
            {pinnedChapters.length === 0 ? (
              <p className="text-sm text-[var(--gm-ink-muted)]">
                No chapters pinned yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {pinnedChapters.map((ch) => {
                  const p = progress[ch.id];
                  const bestPct =
                    p?.quizBestScore !== undefined && p?.quizBestTotal
                      ? Math.round((p.quizBestScore / p.quizBestTotal) * 100)
                      : null;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => onOpenChapter(ch.id)}
                      className="text-left border-b border-[var(--gm-border)] pb-4 hover:border-[var(--gm-border-strong)] transition-colors flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <p className="font-mono text-[11px] text-[var(--gm-ink-muted)] tabular-nums">
                          {String(ch.number).padStart(2, '0')}
                        </p>
                        <h3 className="text-base font-medium text-[var(--gm-ink)]">
                          {ch.title}
                        </h3>
                        <p className="text-xs text-[var(--gm-ink-muted)] line-clamp-2 leading-relaxed">
                          {ch.summary}
                        </p>
                      </div>
                      <p className="text-xs text-[var(--gm-ink-muted)] tabular-nums">
                        {p?.read ? 'Read' : `${ch.readMinutes} min`}
                        {bestPct !== null ? ` · Best ${bestPct}%` : ''}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        );

      case 'atlas-preview':
        return (
          <section key={id} className="space-y-4">
            <div className="flex items-baseline justify-between border-b border-[var(--gm-border)] pb-2">
              <h2 className={`text-lg font-semibold text-[var(--gm-ink)] ${headingClass}`}>
                Quick anatomical reference
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('atlas')}
                className="text-xs text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)] underline underline-offset-4"
              >
                Open 3D atlas
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5 bg-[var(--gm-plate-bg)] border border-[var(--gm-plate-border)] p-3">
                <img
                  src={BRAIN_LOBES_PLATE}
                  alt="Lateral surface diagram of the human brain from Gray's Anatomy"
                  className="w-full h-auto atlas-plate"
                />
              </div>
              <div className="md:col-span-7 space-y-3">
                <p className="text-sm text-[var(--gm-ink-3)] leading-relaxed max-w-lg">
                  Explore 25 MRI-derived structures from FreeSurfer&apos;s open-source human brain model—complete with measured volumes, X-ray transparency, and cutaway planes.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('atlas')}
                  className="text-xs font-medium text-[var(--gm-ink)] border-b border-[var(--gm-border-strong)] pb-0.5 hover:opacity-75"
                >
                  Launch full interactive atlas
                </button>
              </div>
            </div>
          </section>
        );

      case 'mastery':
        return (
          <section key={id} className="space-y-4">
            <div className="flex items-baseline justify-between border-b border-[var(--gm-border)] pb-2">
              <h2 className={`text-lg font-semibold text-[var(--gm-ink)] ${headingClass}`}>
                Chapter progress
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('practice')}
                className="text-xs text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)] underline underline-offset-4"
              >
                Mock exam
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 border border-[var(--gm-border)] bg-[var(--gm-surface)] divide-x divide-y divide-[var(--gm-border)]">
              {CHAPTERS.map((ch) => {
                const p = progress[ch.id];
                const bestPct =
                  p?.quizBestScore !== undefined && p?.quizBestTotal
                    ? Math.round((p.quizBestScore / p.quizBestTotal) * 100)
                    : null;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => onOpenChapter(ch.id)}
                    className="p-3.5 text-left hover:bg-[var(--gm-hover)] transition-colors"
                  >
                    <p className="font-mono text-[11px] text-[var(--gm-ink-muted)] tabular-nums">
                      {String(ch.number).padStart(2, '0')}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[var(--gm-ink)] truncate">
                      {ch.title}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[var(--gm-ink-3)] tabular-nums">
                      {bestPct !== null ? `${bestPct}%` : p?.read ? 'Read' : '—'}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        );

      case 'notes-recent':
        return (
          <section key={id} className="space-y-4">
            <div className="flex items-baseline justify-between border-b border-[var(--gm-border)] pb-2">
              <h2 className={`text-lg font-semibold text-[var(--gm-ink)] ${headingClass}`}>
                Your notes
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('notes')}
                className="text-xs text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)] underline underline-offset-4"
              >
                Open notes
              </button>
            </div>
            {notes.length === 0 ? (
              <div className="flex flex-wrap items-center justify-between gap-4 py-2">
                <p className="text-sm text-[var(--gm-ink-3)]">
                  Upload study files or jot down summaries—everything stays on your device.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('notes')}
                  className="text-xs font-medium text-[var(--gm-ink)] border-b border-[var(--gm-border-strong)] pb-0.5 hover:opacity-75 whitespace-nowrap"
                >
                  Upload notes
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[var(--gm-border)] border-b border-[var(--gm-border)]">
                {notes.slice(0, 4).map((note) => (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => onNavigate('notes')}
                    className="w-full text-left py-3 flex items-baseline justify-between gap-4 hover:bg-[var(--gm-hover)] px-2 -mx-2"
                  >
                    <span className="text-sm font-medium text-[var(--gm-ink)] truncate">
                      {note.title}
                    </span>
                    <span className="text-xs text-[var(--gm-ink-muted)] whitespace-nowrap shrink-0">
                      {new Date(note.updatedAt).toLocaleDateString()}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>
        );
      default:
        return null;
    }
  };

  return (
    <div className={sectionPad}>
      {/* Clean Modern Hero with Live Open-Source FreeSurfer 3D Brain */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-4">
        <div className="lg:col-span-5 space-y-5">
          {countdownText && (
            <p className="text-xs text-[var(--gm-ink-muted)]">{countdownText}</p>
          )}
          <h1
            className={`text-4xl sm:text-5xl font-semibold text-[var(--gm-ink)] tracking-tight leading-[1.08] ${headingClass}`}
          >
            {greetingName
              ? `Welcome back, ${greetingName}.`
              : 'Human brain anatomy, made clear.'}
          </h1>
          <p className="text-base text-[var(--gm-ink-3)] leading-relaxed">
            Eighteen plain-language chapters aligned with the 2019 Irvine Brain Bee, backed by a real MRI-derived 3D model, {TOTAL_QUIZ_QUESTIONS} practice questions, flashcards, and local notes.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('chapters')}
              className="px-5 py-2.5 text-xs font-medium bg-[var(--gm-accent)] text-[var(--gm-accent-ink)] hover:bg-[var(--gm-accent-hover)] transition-colors whitespace-nowrap"
            >
              Start reading
            </button>
            <button
              type="button"
              onClick={() => onNavigate('atlas')}
              className="px-5 py-2.5 text-xs font-medium border border-[var(--gm-border)] bg-[var(--gm-surface)] text-[var(--gm-ink)] hover:border-[var(--gm-border-strong)] transition-colors whitespace-nowrap"
            >
              Full 3D atlas
            </button>
            <PWAInstallButton variant="subtle" />
          </div>
        </div>

        <div className="lg:col-span-7">
          <BrainViewer3D
            compact
            initialStructureId="Hippocampus_L"
            initialXray={false}
            theme={personalization.theme === 'light' ? 'light' : 'dark'}
            onRequestExpand={() => onNavigate('atlas')}
          />
        </div>
      </section>

      {/* Personalized Reorderable Home Modules */}
      {personalization.modules
        .filter((m) => m.visible)
        .map((m) => renderModule(m.id))}
    </div>
  );
}
