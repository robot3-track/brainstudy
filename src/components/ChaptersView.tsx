import { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  ExternalLink,
  Search,
  Trash2,
} from 'lucide-react';
import { CHAPTERS, SYLLABUS_PARTS } from '../data/chapters';
import { CHAPTER_REFERENCES } from '../data/references';
import { Chapter, LessonHighlight, StudyState } from '../types/study';
import { AnnotatedText } from './AnnotatedText';
import {
  BRAIN_SAGITTAL_PLATE,
  NEURON_ANATOMY_PLATE,
  ScientificDiagram,
} from './Diagrams';
import { FlashcardDeck } from './FlashcardDeck';
import { QuizEngine } from './QuizEngine';

const DEEP_STRUCTURES = new Set([
  'Hippocampus_L',
  'Hippocampus_R',
  'Amygdala_L',
  'Amygdala_R',
  'Thalamus_L',
  'Thalamus_R',
  'Putamen_L',
  'Putamen_R',
  'Caudate_L',
  'Caudate_R',
  'Pallidum_L',
  'Pallidum_R',
  'Accumbens_L',
  'Accumbens_R',
  'VentralDC_L',
  'VentralDC_R',
]);

interface ChaptersViewProps {
  state: StudyState;
  selectedChapterId: string | null;
  onSelectChapter: (chapterId: string | null) => void;
  onToggleRead: (chapterId: string) => void;
  onTogglePin: (chapterId: string) => void;
  onOpenAtlas: (structureId?: string, xray?: boolean) => void;
  onAddHighlight: (highlight: LessonHighlight) => void;
  onRemoveHighlight: (highlightId: string) => void;
  onQuizComplete: (
    chapterId: string,
    modeLabel: string,
    score: number,
    total: number,
    answeredByChapter: Record<string, { missed: string[] }>,
  ) => void;
  onRateCard: (chapterId: string, cardId: string, status: 'known' | 'learning') => void;
  onResetChapterCards: (chapterId: string) => void;
}

export function ChaptersView({
  state,
  selectedChapterId,
  onSelectChapter,
  onToggleRead,
  onTogglePin,
  onOpenAtlas,
  onAddHighlight,
  onRemoveHighlight,
  onQuizComplete,
  onRateCard,
  onResetChapterCards,
}: ChaptersViewProps) {
  const [query, setQuery] = useState('');
  const [partFilter, setPartFilter] = useState<number>(0);
  const [chapterTab, setChapterTab] = useState<'study' | 'quiz' | 'flashcards'>('study');
  const [pendingMark, setPendingMark] = useState<{
    text: string;
    sectionHeading: string;
  } | null>(null);
  const articleRef = useRef<HTMLDivElement | null>(null);

  const activeChapter: Chapter | undefined = selectedChapterId
    ? CHAPTERS.find((c) => c.id === selectedChapterId)
    : undefined;

  const chapterHighlights = useMemo(
    () =>
      activeChapter
        ? (state.highlights ?? []).filter((h) => h.chapterId === activeChapter.id)
        : [],
    [state.highlights, activeChapter],
  );

  const headingClass =
    state.personalization.headingFont === 'serif' ? 'heading-serif' : 'heading-sans';
  const proseSizeClass =
    state.personalization.readingSize === 'large'
      ? 'text-[17px] leading-8'
      : 'text-[15.5px] leading-[1.75]';

  const handleTextSelection = (sectionHeading: string) => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) {
      setPendingMark(null);
      return;
    }
    const text = selection.toString().trim().replace(/\s+/g, ' ');
    if (text.length < 4 || text.length > 280) {
      setPendingMark(null);
      return;
    }
    setPendingMark({ text, sectionHeading });
  };

  const handleSaveMark = () => {
    if (!activeChapter || !pendingMark) return;
    const exists = chapterHighlights.some(
      (h) => h.text === pendingMark.text && h.sectionHeading === pendingMark.sectionHeading,
    );
    if (!exists) {
      onAddHighlight({
        id: `hl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        chapterId: activeChapter.id,
        sectionHeading: pendingMark.sectionHeading,
        text: pendingMark.text,
        createdAt: new Date().toISOString(),
      });
    }
    setPendingMark(null);
    window.getSelection()?.removeAllRanges();
  };

  // ==================== INDIVIDUAL CHAPTER READER ====================
  if (activeChapter) {
    const progress = state.progress[activeChapter.id];
    const isPinned = state.personalization.pinnedChapterIds.includes(activeChapter.id);
    const prevChapter = CHAPTERS.find((c) => c.number === activeChapter.number - 1);
    const nextChapter = CHAPTERS.find((c) => c.number === activeChapter.number + 1);
    const knownCards = activeChapter.flashcards.filter(
      (c) => progress?.cardStatus?.[c.id] === 'known',
    ).length;
    const refs = (CHAPTER_REFERENCES[activeChapter.id] ?? []).slice(0, 3);
    const shouldXray = Boolean(
      activeChapter.atlasHighlightId && DEEP_STRUCTURES.has(activeChapter.atlasHighlightId),
    );
    const seenTerms = new Set<string>();

    return (
      <div className="space-y-8">
        {/* Top Breadcrumb & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--gm-border)] pb-4">
          <button
            type="button"
            onClick={() => {
              setChapterTab('study');
              setPendingMark(null);
              onSelectChapter(null);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All chapters
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onTogglePin(activeChapter.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border transition-colors whitespace-nowrap ${
                isPinned
                  ? 'border-[var(--gm-border-strong)] bg-[var(--gm-accent)] text-[var(--gm-accent-ink)]'
                  : 'border-[var(--gm-border)] bg-[var(--gm-surface)] text-[var(--gm-ink-3)] hover:border-[var(--gm-border-strong)] hover:text-[var(--gm-ink)]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              {isPinned ? 'Pinned' : 'Pin'}
            </button>
            <button
              type="button"
              onClick={() => onToggleRead(activeChapter.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border transition-colors whitespace-nowrap ${
                progress?.read
                  ? 'border-[var(--gm-border-strong)] bg-[var(--gm-surface)] text-[var(--gm-ink)] font-medium'
                  : 'border-[var(--gm-border)] bg-[var(--gm-surface)] text-[var(--gm-ink-3)] hover:border-[var(--gm-border-strong)] hover:text-[var(--gm-ink)]'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              {progress?.read ? 'Completed' : 'Mark complete'}
            </button>
          </div>
        </div>

        {/* Clean Chapter Title Header */}
        <header className="max-w-3xl space-y-3">
          <p className="text-xs text-[var(--gm-ink-muted)] tabular-nums">
            Chapter {activeChapter.number} · {activeChapter.part} · {activeChapter.readMinutes} min read
          </p>
          <h1 className={`text-3xl sm:text-4xl font-semibold text-[var(--gm-ink)] tracking-tight ${headingClass}`}>
            {activeChapter.title}
          </h1>
          <p className="text-base text-[var(--gm-ink-3)] leading-relaxed">
            {activeChapter.summary}
          </p>
        </header>

        {/* Sub-navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--gm-border)]">
          <div className="flex items-center gap-6" role="tablist">
            {(
              [
                { id: 'study', label: 'Lesson' },
                { id: 'quiz', label: `Quiz (${activeChapter.quiz.length})` },
                {
                  id: 'flashcards',
                  label: `Flashcards (${knownCards}/${activeChapter.flashcards.length})`,
                },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={chapterTab === t.id}
                onClick={() => {
                  setChapterTab(t.id);
                  setPendingMark(null);
                }}
                className={`pb-3 text-sm border-b-2 -mb-px transition-colors whitespace-nowrap tabular-nums ${
                  chapterTab === t.id
                    ? 'border-[var(--gm-border-strong)] text-[var(--gm-ink)] font-medium'
                    : 'border-transparent text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onOpenAtlas(activeChapter.atlasHighlightId, shouldXray)}
            className="pb-3 text-xs font-medium underline underline-offset-4 text-[var(--gm-ink)] hover:text-[var(--gm-ink-3)] whitespace-nowrap"
          >
            View in 3D atlas
          </button>
        </div>

        {/* Tab Body */}
        {chapterTab === 'study' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left quiet outline sidebar (desktop) */}
            <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-8 text-xs">
              <nav aria-label="Lesson outline" className="space-y-2.5">
                <p className="font-semibold text-[var(--gm-ink)]">On this page</p>
                <ul className="space-y-2 border-l border-[var(--gm-border)] pl-3">
                  {activeChapter.sections.map((sec, idx) => (
                    <li key={sec.heading}>
                      <a
                        href={`#sec-${idx}`}
                        className="text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)] leading-snug block"
                      >
                        {sec.heading}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#sec-terms"
                      className="text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)] block"
                    >
                      Key terms
                    </a>
                  </li>
                </ul>
              </nav>

              {chapterHighlights.length > 0 && (
                <div className="space-y-2.5 pt-4 border-t border-[var(--gm-border)]">
                  <p className="font-semibold text-[var(--gm-ink)]">
                    Saved marks ({chapterHighlights.length})
                  </p>
                  <ul className="space-y-2.5">
                    {chapterHighlights.map((hl) => (
                      <li key={hl.id} className="space-y-1">
                        <p className="text-[var(--gm-ink-2)] line-clamp-2 leading-snug border-l border-[var(--gm-border-strong)] pl-2">
                          {hl.text}
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemoveHighlight(hl.id)}
                          className="text-[11px] text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)] pl-2"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {refs.length > 0 && (
                <div className="space-y-2 pt-4 border-t border-[var(--gm-border)]">
                  <p className="font-semibold text-[var(--gm-ink)]">Sources</p>
                  <ul className="space-y-1.5">
                    {refs.map((r) => (
                      <li key={r.title}>
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-start gap-1 text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)] leading-snug"
                        >
                          <span>{r.publisher}</span>
                          <ExternalLink className="w-3 h-3 shrink-0 mt-0.5" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>

            {/* Right reading column */}
            <div ref={articleRef} className="lg:col-span-9 max-w-[72ch] space-y-10">
              {/* Quiet interaction hint */}
              <p className="text-xs text-[var(--gm-ink-muted)]">
                Select any sentence to mark it locally. Tap any dotted word for a simple definition.
              </p>

              {/* Save-selection bar */}
              {pendingMark && (
                <div className="sticky top-20 z-20 flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[var(--gm-accent)] text-[var(--gm-accent-ink)] text-xs">
                  <span className="truncate max-w-md">
                    “{pendingMark.text}”
                  </span>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={handleSaveMark}
                      className="font-semibold underline underline-offset-4 hover:opacity-80"
                    >
                      Mark passage
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPendingMark(null);
                        window.getSelection()?.removeAllRanges();
                      }}
                      className="text-[var(--gm-accent-ink)] opacity-75 hover:opacity-100"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Primary interactive visual */}
              <ScientificDiagram id={activeChapter.diagramId} />

              {/* Verified anatomical plates for core chapters */}
              {activeChapter.number === 1 && (
                <figure className="border-t border-b border-[var(--gm-border)] py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
                    <figcaption className="text-sm font-semibold text-[var(--gm-ink)]">
                      Multipolar Neuron Anatomy
                    </figcaption>
                    <span className="text-xs text-[var(--gm-ink-muted)]">
                      Blausen Medical (CC BY 3.0)
                    </span>
                  </div>
                  <div className="bg-[var(--gm-plate-bg)] border border-[var(--gm-plate-border)] p-3">
                    <img
                      src={NEURON_ANATOMY_PLATE}
                      alt="Labeled anatomical diagram of a multipolar neuron showing dendrites, cell body, axon, myelin sheath, and terminals"
                      className="w-full h-auto"
                    />
                  </div>
                </figure>
              )}

              {(activeChapter.number === 4 || activeChapter.number === 9) && (
                <figure className="border-t border-b border-[var(--gm-border)] py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
                    <figcaption className="text-sm font-semibold text-[var(--gm-ink)]">
                      Midsagittal Brain Section
                    </figcaption>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenAtlas(activeChapter.atlasHighlightId, true)
                      }
                      className="text-xs underline underline-offset-4 text-[var(--gm-ink)] hover:text-[var(--gm-ink-3)]"
                    >
                      Inspect in 3D
                    </button>
                  </div>
                  <div className="bg-[var(--gm-plate-bg)] border border-[var(--gm-plate-border)] p-3 max-w-lg">
                    <img
                      src={BRAIN_SAGITTAL_PLATE}
                      alt="Midsagittal cross-section anatomical drawing of the human brain from Gray's Anatomy"
                      className="w-full h-auto atlas-plate"
                    />
                    <p className="mt-2 text-[11px] text-[var(--gm-plate-ink)]">
                      Gray&apos;s Anatomy (public domain)
                    </p>
                  </div>
                </figure>
              )}

              {/* Lesson sections with clickable definitions & selectable marking */}
              <div className="space-y-9">
                {activeChapter.sections.map((sec, idx) => (
                  <section
                    key={sec.heading}
                    id={`sec-${idx}`}
                    className="space-y-3 scroll-mt-24"
                    onMouseUp={() => handleTextSelection(sec.heading)}
                    onTouchEnd={() => handleTextSelection(sec.heading)}
                  >
                    <h2 className={`text-xl font-semibold text-[var(--gm-ink)] ${headingClass}`}>
                      {sec.heading}
                    </h2>
                    <div className={`text-[var(--gm-ink-2)] ${proseSizeClass}`}>
                      <AnnotatedText
                        text={sec.body}
                        chapterId={activeChapter.id}
                        highlights={chapterHighlights}
                        onRemoveHighlight={onRemoveHighlight}
                        onOpenChapter={(id) => {
                          setChapterTab('study');
                          onSelectChapter(id);
                        }}
                        seenTerms={seenTerms}
                      />
                    </div>
                    {sec.points && (
                      <ul className={`space-y-2 list-disc pl-5 text-[var(--gm-ink-2)] ${proseSizeClass}`}>
                        {sec.points.map((pt) => (
                          <li key={pt}>
                            <AnnotatedText
                              text={pt}
                              chapterId={activeChapter.id}
                              highlights={chapterHighlights}
                              onRemoveHighlight={onRemoveHighlight}
                              onOpenChapter={(id) => {
                                setChapterTab('study');
                                onSelectChapter(id);
                              }}
                              seenTerms={seenTerms}
                            />
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              {activeChapter.secondaryDiagramId && (
                <ScientificDiagram id={activeChapter.secondaryDiagramId} />
              )}

              {/* Clean study note callout */}
              <aside className="border-l-2 border-[var(--gm-border-strong)] pl-5 py-1 space-y-1.5">
                <h3 className="text-xs font-semibold text-[var(--gm-ink)]">
                  Competition takeaway
                </h3>
                <p className="text-sm text-[var(--gm-ink-2)] leading-relaxed">
                  {activeChapter.contestNote}
                </p>
              </aside>

              {/* Key Terms */}
              <section id="sec-terms" className="space-y-3 scroll-mt-24">
                <h2 className={`text-xl font-semibold text-[var(--gm-ink)] ${headingClass}`}>
                  Key Terms
                </h2>
                <dl className="divide-y divide-[var(--gm-border)] border-t border-b border-[var(--gm-border)]">
                  {activeChapter.keyTerms.map((kt) => (
                    <div
                      key={kt.term}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-3.5"
                    >
                      <dt className="sm:col-span-4 text-sm font-semibold text-[var(--gm-ink)]">
                        {kt.term}
                      </dt>
                      <dd className="sm:col-span-8 text-sm text-[var(--gm-ink-3)] leading-relaxed">
                        {kt.definition}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              {/* Saved marks list for mobile/tablet users */}
              {chapterHighlights.length > 0 && (
                <section className="lg:hidden space-y-3 pt-2">
                  <h2 className={`text-lg font-semibold text-[var(--gm-ink)] ${headingClass}`}>
                    Saved marks ({chapterHighlights.length})
                  </h2>
                  <ul className="divide-y divide-[var(--gm-border)] border-t border-b border-[var(--gm-border)]">
                    {chapterHighlights.map((hl) => (
                      <li
                        key={hl.id}
                        className="py-3 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-0.5">
                          <p className="text-sm text-[var(--gm-ink)]">{hl.text}</p>
                          <p className="text-xs text-[var(--gm-ink-muted)]">{hl.sectionHeading}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveHighlight(hl.id)}
                          aria-label="Remove saved mark"
                          className="p-1.5 text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Compact sources line for mobile */}
              {refs.length > 0 && (
                <div className="lg:hidden flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--gm-ink-muted)] pt-2">
                  <span className="font-medium text-[var(--gm-ink)]">Sources:</span>
                  {refs.map((r) => (
                    <a
                      key={r.title}
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[var(--gm-ink)] underline underline-offset-4"
                    >
                      {r.publisher}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              )}

              {/* Chapter footer actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[var(--gm-border)]">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setChapterTab('quiz')}
                    className="px-4 py-2.5 text-xs font-medium bg-[var(--gm-accent)] text-[var(--gm-accent-ink)] hover:bg-[var(--gm-accent-hover)] transition-colors whitespace-nowrap"
                  >
                    Take quiz
                  </button>
                  <button
                    type="button"
                    onClick={() => setChapterTab('flashcards')}
                    className="px-4 py-2.5 text-xs font-medium border border-[var(--gm-border)] bg-[var(--gm-surface)] text-[var(--gm-ink)] hover:border-[var(--gm-border-strong)] transition-colors whitespace-nowrap"
                  >
                    Flashcards
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleRead(activeChapter.id)}
                  className="text-xs underline underline-offset-4 text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)] whitespace-nowrap"
                >
                  {progress?.read ? 'Completed' : 'Mark complete'}
                </button>
              </div>
            </div>
          </div>
        )}

        {chapterTab === 'quiz' && (
          <div className="max-w-3xl">
            <QuizEngine
              title={`Chapter ${activeChapter.number}: ${activeChapter.title}`}
              subtitle="Chapter Quiz"
              questions={activeChapter.quiz.map((q) => ({
                ...q,
                chapterId: activeChapter.id,
                chapterNumber: activeChapter.number,
                chapterTitle: activeChapter.title,
              }))}
              onComplete={(res) =>
                onQuizComplete(
                  activeChapter.id,
                  `Chapter ${activeChapter.number} Quiz`,
                  res.score,
                  res.total,
                  res.answeredByChapter,
                )
              }
            />
          </div>
        )}

        {chapterTab === 'flashcards' && (
          <div className="max-w-3xl">
            <FlashcardDeck
              title={`Chapter ${activeChapter.number}: ${activeChapter.title}`}
              cards={activeChapter.flashcards}
              cardStatus={progress?.cardStatus ?? {}}
              onRateCard={(cardId, status) =>
                onRateCard(activeChapter.id, cardId, status)
              }
              onResetDeck={() => onResetChapterCards(activeChapter.id)}
            />
          </div>
        )}

        {/* Prev / Next Chapter Navigation */}
        <nav
          aria-label="Chapter navigation"
          className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--gm-border)] pt-6"
        >
          {prevChapter ? (
            <button
              type="button"
              onClick={() => {
                setChapterTab('study');
                setPendingMark(null);
                onSelectChapter(prevChapter.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 text-left text-sm text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)]"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>
                <span className="block text-[11px] text-[var(--gm-ink-muted)]">Previous</span>
                {prevChapter.title}
              </span>
            </button>
          ) : (
            <span />
          )}

          {nextChapter && (
            <button
              type="button"
              onClick={() => {
                setChapterTab('study');
                setPendingMark(null);
                onSelectChapter(nextChapter.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 text-right text-sm text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)]"
            >
              <span>
                <span className="block text-[11px] text-[var(--gm-ink-muted)]">Next</span>
                {nextChapter.title}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          )}
        </nav>
      </div>
    );
  }

  // ==================== CHAPTER DIRECTORY ====================
  const filteredParts = SYLLABUS_PARTS.filter((p) =>
    partFilter === 0 ? true : p.number === partFilter,
  );

  const matchesSearch = (ch: Chapter) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      ch.title.toLowerCase().includes(q) ||
      ch.summary.toLowerCase().includes(q) ||
      ch.keyTerms.some((t) => t.term.toLowerCase().includes(q))
    );
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[var(--gm-border)] pb-6 space-y-2">
        <h1 className={`text-3xl sm:text-4xl font-semibold text-[var(--gm-ink)] ${headingClass}`}>
          Chapters
        </h1>
        <p className="text-sm text-[var(--gm-ink-3)] max-w-xl">
          Eighteen chapters following the 2019 Irvine Brain Bee syllabus, with quizzes, flashcards, and clickable definitions.
        </p>
      </div>

      {/* Clean Filter & Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <button
            type="button"
            onClick={() => setPartFilter(0)}
            className={`text-xs pb-1 border-b transition-colors whitespace-nowrap ${
              partFilter === 0
                ? 'border-[var(--gm-border-strong)] text-[var(--gm-ink)] font-semibold'
                : 'border-transparent text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)]'
            }`}
          >
            All parts
          </button>
          {SYLLABUS_PARTS.map((p) => (
            <button
              key={p.number}
              type="button"
              onClick={() => setPartFilter(p.number)}
              className={`text-xs pb-1 border-b transition-colors whitespace-nowrap ${
                partFilter === p.number
                  ? 'border-[var(--gm-border-strong)] text-[var(--gm-ink)] font-semibold'
                  : 'border-transparent text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)]'
              }`}
            >
              Part {p.number}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-[var(--gm-ink-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapters or terms..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-[var(--gm-border)] bg-[var(--gm-surface)] focus:border-[var(--gm-border-strong)] outline-none"
          />
        </div>
      </div>

      {/* Grouped chapter rows */}
      <div className="space-y-10">
        {filteredParts.map((part) => {
          const items = CHAPTERS.filter(
            (c) => c.partNumber === part.number && matchesSearch(c),
          );
          if (items.length === 0) return null;

          return (
            <section key={part.number} className="space-y-1">
              <div className="flex items-baseline justify-between border-b border-[var(--gm-border-strong)] pb-2">
                <h2 className={`text-lg font-semibold text-[var(--gm-ink)] ${headingClass}`}>
                  Part {part.number}. {part.title}
                </h2>
              </div>

              <div className="divide-y divide-[var(--gm-border)] border-b border-[var(--gm-border)]">
                {items.map((ch) => {
                  const p = state.progress[ch.id];
                  const isPinned = state.personalization.pinnedChapterIds.includes(ch.id);
                  const markCount = (state.highlights ?? []).filter(
                    (h) => h.chapterId === ch.id,
                  ).length;
                  const bestPct =
                    p?.quizBestScore !== undefined && p?.quizBestTotal
                      ? Math.round((p.quizBestScore / p.quizBestTotal) * 100)
                      : null;

                  return (
                    <div
                      key={ch.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 hover:bg-[var(--gm-hover)] px-2 -mx-2 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setChapterTab('study');
                          onSelectChapter(ch.id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="text-left flex-1 space-y-0.5"
                      >
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <span className="font-mono text-xs text-[var(--gm-ink-muted)] tabular-nums">
                            {String(ch.number).padStart(2, '0')}
                          </span>
                          <span className="text-base font-medium text-[var(--gm-ink)]">
                            {ch.title}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--gm-ink-muted)] leading-relaxed pl-6 max-w-2xl">
                          {ch.summary}
                        </p>
                      </button>

                      <div className="flex items-center gap-4 text-xs text-[var(--gm-ink-muted)] shrink-0 pl-6 sm:pl-0 tabular-nums">
                        <span>
                          {p?.read ? 'Read' : `${ch.readMinutes} min`}
                          {bestPct !== null ? ` · ${bestPct}%` : ''}
                          {markCount > 0 ? ` · ${markCount} mark${markCount === 1 ? '' : 's'}` : ''}
                        </span>
                        <button
                          type="button"
                          onClick={() => onTogglePin(ch.id)}
                          aria-label={isPinned ? `Unpin ${ch.title}` : `Pin ${ch.title}`}
                          className={`p-1 transition-colors ${
                            isPinned
                              ? 'text-[var(--gm-ink)]'
                              : 'text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)]'
                          }`}
                        >
                          <Bookmark
                            className="w-4 h-4"
                            fill={isPinned ? 'currentColor' : 'none'}
                          />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
