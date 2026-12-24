import { Fragment, useEffect, useRef, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import {
  GLOSSARY_PATTERN,
  GlossaryEntry,
  lookupGlossaryTerm,
} from '../data/glossary';
import { LessonHighlight } from '../types/study';

interface AnnotatedTextProps {
  text: string;
  chapterId: string;
  highlights: LessonHighlight[];
  onRemoveHighlight: (highlightId: string) => void;
  onOpenChapter?: (chapterId: string) => void;
  /** Optional set of already-explained glossary terms to avoid cluttering repeated words */
  seenTerms?: Set<string>;
}

interface TextSegment {
  kind: 'plain' | 'highlight' | 'term';
  content: string;
  highlight?: LessonHighlight;
  entry?: GlossaryEntry;
}

function splitByHighlightsAndTerms(
  text: string,
  highlights: LessonHighlight[],
  seenTerms?: Set<string>,
): TextSegment[] {
  // 1. Mark user-saved passages first (exact substring match, longest first)
  const ranges: { start: number; end: number; highlight: LessonHighlight }[] = [];
  const sorted = [...highlights]
    .filter((h) => h.text.trim().length > 0)
    .sort((a, b) => b.text.length - a.text.length);

  for (const h of sorted) {
    const idx = text.indexOf(h.text);
    if (idx === -1) continue;
    const end = idx + h.text.length;
    const overlaps = ranges.some((r) => idx < r.end && end > r.start);
    if (!overlaps) {
      ranges.push({ start: idx, end, highlight: h });
    }
  }
  ranges.sort((a, b) => a.start - b.start);

  const roughSegments: TextSegment[] = [];
  let cursor = 0;
  for (const r of ranges) {
    if (r.start > cursor) {
      roughSegments.push({ kind: 'plain', content: text.slice(cursor, r.start) });
    }
    roughSegments.push({
      kind: 'highlight',
      content: text.slice(r.start, r.end),
      highlight: r.highlight,
    });
    cursor = r.end;
  }
  if (cursor < text.length) {
    roughSegments.push({ kind: 'plain', content: text.slice(cursor) });
  }

  // 2. Within plain segments, turn glossary terms into clickable dotted-underlined words
  const finalSegments: TextSegment[] = [];
  for (const seg of roughSegments) {
    if (seg.kind !== 'plain') {
      finalSegments.push(seg);
      continue;
    }

    GLOSSARY_PATTERN.lastIndex = 0;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = GLOSSARY_PATTERN.exec(seg.content)) !== null) {
      const matchedText = match[0];
      const entry = lookupGlossaryTerm(matchedText);
      const canonical = entry?.term.toLowerCase() ?? matchedText.toLowerCase();

      // Only annotate first appearance per section/chapter when seenTerms provided
      if (!entry || (seenTerms && seenTerms.has(canonical))) {
        continue;
      }
      seenTerms?.add(canonical);

      if (match.index > lastIndex) {
        finalSegments.push({
          kind: 'plain',
          content: seg.content.slice(lastIndex, match.index),
        });
      }
      finalSegments.push({
        kind: 'term',
        content: matchedText,
        entry,
      });
      lastIndex = match.index + matchedText.length;
    }
    if (lastIndex < seg.content.length) {
      finalSegments.push({
        kind: 'plain',
        content: seg.content.slice(lastIndex),
      });
    }
  }

  return finalSegments;
}

export function AnnotatedText({
  text,
  chapterId,
  highlights,
  onRemoveHighlight,
  onOpenChapter,
  seenTerms,
}: AnnotatedTextProps) {
  const [activeTerm, setActiveTerm] = useState<{
    entry: GlossaryEntry;
    label: string;
  } | null>(null);
  const [activeHighlight, setActiveHighlight] = useState<LessonHighlight | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!activeTerm && !activeHighlight) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveTerm(null);
        setActiveHighlight(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeTerm, activeHighlight]);

  const segments = splitByHighlightsAndTerms(text, highlights, seenTerms);

  return (
    <span className="relative">
      {segments.map((seg, i) => {
        if (seg.kind === 'plain') {
          return <Fragment key={i}>{seg.content}</Fragment>;
        }

        if (seg.kind === 'highlight' && seg.highlight) {
          const isOpen = activeHighlight?.id === seg.highlight.id;
          return (
            <mark
              key={i}
              onClick={(e) => {
                e.stopPropagation();
                setActiveTerm(null);
                setActiveHighlight(isOpen ? null : seg.highlight!);
              }}
              title="Saved mark — click to manage"
              className="bg-[var(--gm-mark-bg)] text-[var(--gm-mark-ink)] border-b border-[var(--gm-border-hover)] px-0.5 cursor-pointer hover:bg-[var(--gm-mark-hover)] transition-colors"
            >
              {seg.content}
            </mark>
          );
        }

        if (seg.kind === 'term' && seg.entry) {
          const isOpen = activeTerm?.entry.term === seg.entry.term;
          return (
            <button
              key={i}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveHighlight(null);
                setActiveTerm(isOpen ? null : { entry: seg.entry!, label: seg.content });
              }}
              className={`inline text-left font-inherit border-b border-dotted transition-colors cursor-pointer ${
                isOpen
                  ? 'border-[var(--gm-border-strong)] bg-[var(--gm-surface-elev)] text-[var(--gm-ink)]'
                  : 'border-[var(--gm-ink-muted)] text-inherit hover:border-[var(--gm-border-strong)] hover:text-[var(--gm-ink)]'
              }`}
            >
              {seg.content}
            </button>
          );
        }

        return null;
      })}

      {/* Clean inline definition card (no floating popper overflow on mobile) */}
      {activeTerm && (
        <span
          ref={cardRef}
          role="dialog"
          aria-label={`Definition of ${activeTerm.entry.term}`}
          className="block my-3 p-4 bg-[var(--gm-surface)] border border-[var(--gm-border-strong)] text-[var(--gm-ink)] text-sm font-normal not-italic leading-relaxed"
        >
          <span className="flex items-start justify-between gap-3">
            <span className="space-y-1">
              <span className="block font-semibold capitalize text-[var(--gm-ink)]">
                {activeTerm.entry.term}
              </span>
              <span className="block text-[var(--gm-ink-3)] text-[13px] leading-relaxed">
                {activeTerm.entry.simpleDefinition}
              </span>
              {activeTerm.entry.chapterId &&
                activeTerm.entry.chapterId !== chapterId &&
                onOpenChapter && (
                  <button
                    type="button"
                    onClick={() => onOpenChapter(activeTerm.entry.chapterId!)}
                    className="inline-block mt-1.5 text-xs font-medium text-[var(--gm-ink)] border-b border-[var(--gm-border-strong)] pb-0.5 hover:opacity-75"
                  >
                    See related chapter
                  </button>
                )}
            </span>
            <button
              type="button"
              onClick={() => setActiveTerm(null)}
              aria-label="Close definition"
              className="p-1 text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)] shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </span>
        </span>
      )}

      {activeHighlight && (
        <span
          role="dialog"
          aria-label="Saved mark actions"
          className="flex flex-wrap items-center justify-between gap-3 my-3 p-3 bg-[var(--gm-hover)] border border-[var(--gm-border-strong)] text-xs text-[var(--gm-ink)]"
        >
          <span className="text-[var(--gm-ink-3)]">
            Saved mark from <strong className="text-[var(--gm-ink)]">{activeHighlight.sectionHeading}</strong>
          </span>
          <span className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onRemoveHighlight(activeHighlight.id);
                setActiveHighlight(null);
              }}
              className="inline-flex items-center gap-1 text-[var(--gm-ink)] font-medium border-b border-[var(--gm-border-strong)] pb-0.5 hover:opacity-75"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Remove mark
            </button>
            <button
              type="button"
              onClick={() => setActiveHighlight(null)}
              aria-label="Close mark actions"
              className="p-0.5 text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </span>
        </span>
      )}
    </span>
  );
}
