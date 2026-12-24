import { ArrowDown, ArrowUp, RotateCcw, X } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { DEFAULT_PERSONALIZATION } from '../lib/storage';
import { PersonalizationConfig } from '../types/study';

interface CustomizeModalProps {
  open: boolean;
  config: PersonalizationConfig;
  onChange: (next: PersonalizationConfig) => void;
  onClose: () => void;
}

export function CustomizeModal({
  open,
  config,
  onChange,
  onClose,
}: CustomizeModalProps) {
  if (!open) return null;

  const moveModule = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= config.modules.length) return;
    const nextModules = [...config.modules];
    const [moved] = nextModules.splice(index, 1);
    nextModules.splice(target, 0, moved);
    onChange({ ...config, modules: nextModules });
  };

  const toggleModule = (index: number) => {
    const nextModules = config.modules.map((m, i) =>
      i === index ? { ...m, visible: !m.visible } : m,
    );
    onChange({ ...config, modules: nextModules });
  };

  const togglePin = (chId: string) => {
    const has = config.pinnedChapterIds.includes(chId);
    const nextPins = has
      ? config.pinnedChapterIds.filter((id) => id !== chId)
      : [...config.pinnedChapterIds, chId];
    onChange({ ...config, pinnedChapterIds: nextPins });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Customize home page"
    >
      <div
        className="absolute inset-0 bg-[var(--gm-overlay)] gm-fade-in"
        onClick={onClose}
      />
      <div
        className="relative z-10 w-full max-w-md bg-[var(--gm-surface)] h-full overflow-y-auto thin-scroll border-l border-[var(--gm-border)] p-6 space-y-6 gm-slide-in-right shadow-[0_0_48px_rgba(0,0,0,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-[var(--gm-border)] pb-4">
          <div>
            <h2 className="text-xl font-semibold text-[var(--gm-ink)] heading-serif">
              Customize Home Page
            </h2>
            <p className="text-xs text-[var(--gm-ink-muted)] mt-0.5">
              Saved automatically in your browser’s local storage.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close customization panel"
            className="p-1.5 text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Profile / Goal */}
        <div className="space-y-4">
          <h3 className="text-xs font-semibold text-[var(--gm-ink)]">Profile & Goal</h3>
          <label className="block space-y-1">
            <span className="text-xs text-[var(--gm-ink-3)]">Your name (optional greeting)</span>
            <input
              type="text"
              value={config.studentName}
              onChange={(e) =>
                onChange({ ...config, studentName: e.target.value })
              }
              placeholder="e.g., Jordan"
              className="w-full px-3 py-2 text-sm border border-[var(--gm-border)] bg-[var(--gm-surface-alt)] focus:border-[var(--gm-border-strong)] outline-none"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="text-xs text-[var(--gm-ink-3)]">Target exam date</span>
              <input
                type="date"
                value={config.targetExamDate}
                onChange={(e) =>
                  onChange({ ...config, targetExamDate: e.target.value })
                }
                className="w-full px-2.5 py-2 text-xs border border-[var(--gm-border)] bg-[var(--gm-surface-alt)] focus:border-[var(--gm-border-strong)] outline-none"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs text-[var(--gm-ink-3)]">Daily item goal</span>
              <input
                type="number"
                min={5}
                max={200}
                value={config.dailyGoalItems}
                onChange={(e) =>
                  onChange({
                    ...config,
                    dailyGoalItems: Math.max(5, parseInt(e.target.value || '20', 10)),
                  })
                }
                className="w-full px-3 py-2 text-sm border border-[var(--gm-border)] bg-[var(--gm-surface-alt)] focus:border-[var(--gm-border-strong)] outline-none tabular-nums"
              />
            </label>
          </div>
          <label className="block space-y-1">
            <span className="text-xs text-[var(--gm-ink-3)]">Target competition name</span>
            <input
              type="text"
              value={config.targetExamLabel}
              onChange={(e) =>
                onChange({ ...config, targetExamLabel: e.target.value })
              }
              placeholder="Irvine Brain Bee"
              className="w-full px-3 py-2 text-sm border border-[var(--gm-border)] bg-[var(--gm-surface-alt)] focus:border-[var(--gm-border-strong)] outline-none"
            />
          </label>
        </div>

        {/* Reading & Typography Preferences */}
        <div className="space-y-3 border-t border-[var(--gm-border)] pt-5">
          <h3 className="text-xs font-semibold text-[var(--gm-ink)]">Display Preferences</h3>
          <div className="flex items-center justify-between text-xs">
            <span className="text-[var(--gm-ink-3)]">Appearance</span>
            <div className="flex border border-[var(--gm-border)]">
              {(['dark', 'light'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onChange({ ...config, theme: mode })}
                  className={`px-3 py-1.5 capitalize transition-colors ${
                    (config.theme ?? 'dark') === mode
                      ? 'bg-[var(--gm-accent)] text-[var(--gm-accent-ink)]'
                      : 'text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-[var(--gm-ink-3)]">Heading style</span>
            <div className="flex border border-[var(--gm-border)]">
              {(['serif', 'sans'] as const).map((font) => (
                <button
                  key={font}
                  onClick={() => onChange({ ...config, headingFont: font })}
                  className={`px-3 py-1.5 capitalize ${
                    config.headingFont === font
                      ? 'bg-[var(--gm-accent)] text-[var(--gm-accent-ink)]'
                      : 'text-[var(--gm-ink-3)]'
                  }`}
                >
                  {font}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-[var(--gm-ink-3)]">Reading text size</span>
            <div className="flex border border-[var(--gm-border)]">
              {(['standard', 'large'] as const).map((sz) => (
                <button
                  key={sz}
                  onClick={() => onChange({ ...config, readingSize: sz })}
                  className={`px-3 py-1.5 capitalize ${
                    config.readingSize === sz
                      ? 'bg-[var(--gm-accent)] text-[var(--gm-accent-ink)]'
                      : 'text-[var(--gm-ink-3)]'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-[var(--gm-ink-3)]">Home spacing</span>
            <div className="flex border border-[var(--gm-border)]">
              {(['comfortable', 'compact'] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => onChange({ ...config, density: d })}
                  className={`px-3 py-1.5 capitalize ${
                    config.density === d
                      ? 'bg-[var(--gm-accent)] text-[var(--gm-accent-ink)]'
                      : 'text-[var(--gm-ink-3)]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Home Section Order & Visibility */}
        <div className="space-y-3 border-t border-[var(--gm-border)] pt-5">
          <h3 className="text-xs font-semibold text-[var(--gm-ink)]">
            Home Sections (Order & Visibility)
          </h3>
          <div className="divide-y divide-[var(--gm-border)] border border-[var(--gm-border)]">
            {config.modules.map((mod, idx) => (
              <div
                key={mod.id}
                className="flex items-center justify-between px-3 py-2.5 text-xs"
              >
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={mod.visible}
                    onChange={() => toggleModule(idx)}
                    className="accent-[var(--gm-accent)]"
                  />
                  <span className={mod.visible ? 'text-[var(--gm-ink)]' : 'text-[var(--gm-ink-muted)]'}>
                    {mod.label}
                  </span>
                </label>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => moveModule(idx, -1)}
                    disabled={idx === 0}
                    aria-label={`Move ${mod.label} up`}
                    className="p-1 text-[var(--gm-ink-3)] disabled:opacity-25 hover:text-[var(--gm-ink)]"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => moveModule(idx, 1)}
                    disabled={idx === config.modules.length - 1}
                    aria-label={`Move ${mod.label} down`}
                    className="p-1 text-[var(--gm-ink-3)] disabled:opacity-25 hover:text-[var(--gm-ink)]"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pinned Chapters Selector */}
        <div className="space-y-3 border-t border-[var(--gm-border)] pt-5">
          <h3 className="text-xs font-semibold text-[var(--gm-ink)]">
            Pinned Chapters ({config.pinnedChapterIds.length})
          </h3>
          <div className="max-h-52 overflow-y-auto thin-scroll border border-[var(--gm-border)] divide-y divide-[var(--gm-border)]">
            {CHAPTERS.map((ch) => {
              const checked = config.pinnedChapterIds.includes(ch.id);
              return (
                <label
                  key={ch.id}
                  className="flex items-center gap-2.5 px-3 py-2 text-xs cursor-pointer hover:bg-[var(--gm-hover)]"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => togglePin(ch.id)}
                    className="accent-[var(--gm-accent)]"
                  />
                  <span className="font-mono text-[var(--gm-ink-muted)] tabular-nums">
                    {String(ch.number).padStart(2, '0')}
                  </span>
                  <span className="text-[var(--gm-ink)] truncate">{ch.title}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between border-t border-[var(--gm-border)] pt-4">
          <button
            onClick={() =>
              onChange({
                ...DEFAULT_PERSONALIZATION,
                pinnedChapterIds: [...DEFAULT_PERSONALIZATION.pinnedChapterIds],
                modules: DEFAULT_PERSONALIZATION.modules.map((m) => ({ ...m })),
              })
            }
            className="inline-flex items-center gap-1.5 text-xs text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset layout
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium bg-[var(--gm-accent)] text-[var(--gm-accent-ink)] hover:bg-[var(--gm-accent-hover)]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
