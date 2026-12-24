import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { Flashcard } from '../types/study';

interface FlashcardDeckProps {
  title: string;
  cards: Flashcard[];
  cardStatus: Record<string, 'known' | 'learning'>;
  onRateCard: (cardId: string, status: 'known' | 'learning') => void;
  onResetDeck?: () => void;
}

export function FlashcardDeck({
  title,
  cards,
  cardStatus,
  onRateCard,
  onResetDeck,
}: FlashcardDeckProps) {
  // Stable deck identity so parent re-renders (e.g. saving cardStatus) never reset the index to 0
  const deckKey = useMemo(() => cards.map((c) => c.id).join('|'), [cards]);
  const [order, setOrder] = useState<Flashcard[]>(cards);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setOrder(cards);
    setIndex(0);
    setFlipped(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deckKey]);

  const advanceToNext = () => {
    if (order.length <= 1) {
      setFlipped(false);
      return;
    }
    setFlipped(false);
    setIndex((i) => (i + 1 < order.length ? i + 1 : 0));
  };

  const handleRate = (status: 'known' | 'learning') => {
    const current = order[Math.min(index, order.length - 1)];
    if (!current) return;
    onRateCard(current.id, status);
    advanceToNext();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        setIndex((i) => (order.length > 0 ? Math.min(order.length - 1, i + 1) : 0));
        setFlipped(false);
      } else if (e.key === 'ArrowLeft') {
        setIndex((i) => Math.max(0, i - 1));
        setFlipped(false);
      } else if (e.key === '1' && order[index]) {
        onRateCard(order[index].id, 'learning');
        setFlipped(false);
        setIndex((i) => (i + 1 < order.length ? i + 1 : 0));
      } else if (e.key === '2' && order[index]) {
        onRateCard(order[index].id, 'known');
        setFlipped(false);
        setIndex((i) => (i + 1 < order.length ? i + 1 : 0));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [order, index, onRateCard]);

  if (order.length === 0) {
    return (
      <div className="border border-[var(--gm-border)] bg-[var(--gm-surface)] p-8 text-center">
        <p className="text-sm text-[var(--gm-ink-3)]">No flashcards available for this selection.</p>
      </div>
    );
  }

  const safeIndex = Math.min(index, order.length - 1);
  const card = order[safeIndex];
  const knownCount = order.filter((c) => cardStatus[c.id] === 'known').length;
  const currentStatus = cardStatus[card.id];

  const handleShuffle = () => {
    const copy = [...order];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setOrder(copy);
    setIndex(0);
    setFlipped(false);
  };

  return (
    <div className="space-y-4">
      {/* Metadata row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[var(--gm-ink-muted)] tabular-nums">
          {title} · Card {safeIndex + 1} of {order.length} · {knownCount} known
        </p>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 text-xs text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)] transition-colors whitespace-nowrap"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Shuffle
          </button>
          {onResetDeck && (
            <button
              type="button"
              onClick={() => {
                onResetDeck();
                setIndex(0);
                setFlipped(false);
              }}
              className="inline-flex items-center gap-1.5 text-xs text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)] transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset progress
            </button>
          )}
        </div>
      </div>

      {/* Flip Card */}
      <div className="flip-perspective">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          aria-label={flipped ? 'Show question side' : 'Reveal answer side'}
          className="relative block w-full text-left h-[260px] sm:h-[290px]"
        >
          <div className={`flip-inner relative w-full h-full ${flipped ? 'is-flipped' : ''}`}>
            {/* Front */}
            <div className="flip-face absolute inset-0 border border-[var(--gm-border-strong)]/45 bg-[var(--gm-surface)] p-6 sm:p-10 flex flex-col justify-between shadow-[0_12px_36px_-18px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between text-xs text-[var(--gm-ink-muted)]">
                <span>{card.category ?? 'Term'} · Question</span>
                <span>
                  {currentStatus === 'known'
                    ? 'Marked known'
                    : currentStatus === 'learning'
                    ? 'Still learning'
                    : 'Not rated'}
                </span>
              </div>
              <p className="text-xl sm:text-2xl font-medium text-[var(--gm-ink)] heading-serif text-center leading-snug">
                {card.front}
              </p>
              <p className="text-[11px] text-[var(--gm-ink-muted)] text-center">
                Click card or press Space to flip
              </p>
            </div>

            {/* Back */}
            <div className="flip-face flip-back absolute inset-0 border border-[var(--gm-border-strong)] bg-[var(--gm-surface-back)] text-[#F1F5F9] p-6 sm:p-10 flex flex-col justify-between shadow-[0_12px_36px_-18px_rgba(0,0,0,0.5)]">
              <div className="flex items-center justify-between text-xs text-[#C5D2E2]">
                <span>{card.category ?? 'Term'} · Answer</span>
                <span className="truncate max-w-[200px]">
                  {card.front}
                </span>
              </div>
              <p className="text-base sm:text-lg leading-relaxed text-center max-w-xl mx-auto text-[#F8FAFC]">
                {card.back}
              </p>
              <p className="text-[11px] text-[#C5D2E2] text-center">
                Press 1 for Still learning · Press 2 for Know it (auto-advances)
              </p>
            </div>
          </div>
        </button>
      </div>

      {/* Rating & Navigation Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setIndex((i) => Math.max(0, i - 1));
              setFlipped(false);
            }}
            disabled={safeIndex === 0}
            aria-label="Previous card"
            className="p-2.5 border border-[var(--gm-border)] bg-[var(--gm-surface)] text-[var(--gm-ink)] disabled:opacity-35 hover:border-[var(--gm-border-strong)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setIndex((i) => Math.min(order.length - 1, i + 1));
              setFlipped(false);
            }}
            disabled={safeIndex === order.length - 1}
            aria-label="Next card"
            className="p-2.5 border border-[var(--gm-border)] bg-[var(--gm-surface)] text-[var(--gm-ink)] disabled:opacity-35 hover:border-[var(--gm-border-strong)] transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleRate('learning')}
            className="px-4 py-2.5 text-xs font-medium border border-[var(--gm-border-strong)]/45 bg-[var(--gm-surface)] text-[var(--gm-ink)] hover:border-[var(--gm-border-hover)] hover:bg-[var(--gm-surface-elev)] transition-colors whitespace-nowrap"
          >
            Still learning
          </button>
          <button
            type="button"
            onClick={() => handleRate('known')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium bg-[var(--gm-accent)] text-[var(--gm-accent-ink)] hover:bg-[var(--gm-accent-hover)] transition-colors whitespace-nowrap"
          >
            <Check className="w-3.5 h-3.5" />
            Know it
          </button>
        </div>
      </div>
    </div>
  );
}
