import { useEffect, useState } from 'react';
import { BrainViewer3D } from './components/BrainViewer3D';
import { ChaptersView } from './components/ChaptersView';
import { CustomizeModal } from './components/CustomizeModal';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { NotesView } from './components/NotesView';
import { OfflineIndicator } from './components/PWAInstallButton';
import { PracticeView } from './components/PracticeView';
import {
  emptyChapterProgress,
  exportStudyBackup,
  getTodayKey,
  loadStudyState,
  saveStudyState,
} from './lib/storage';
import {
  AppView,
  LessonHighlight,
  PersonalizationConfig,
  StudyNote,
  StudyState,
} from './types/study';

export default function App() {
  const [state, setState] = useState<StudyState>(() => loadStudyState());
  const [view, setView] = useState<AppView>('home');
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [atlasRequest, setAtlasRequest] = useState<{
    structureId: string;
    xray: boolean;
  }>({ structureId: 'Hippocampus_L', xray: false });
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  const theme: 'dark' | 'light' =
    state.personalization.theme === 'light' ? 'light' : 'dark';

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0b1526' : '#f4f6fa');
    }
  }, [theme]);

  useEffect(() => {
    const result = saveStudyState(state);
    if (!result.ok && result.error) {
      setStorageWarning(result.error);
    } else if (result.ok && storageWarning) {
      setStorageWarning(null);
    }
  }, [state]);

  const handleToggleTheme = () => {
    setState((prev) => ({
      ...prev,
      personalization: {
        ...prev.personalization,
        theme: prev.personalization.theme === 'light' ? 'dark' : 'light',
      },
    }));
  };

  const bumpDailyActivity = (prev: StudyState, delta: number) => {
    const key = getTodayKey();
    return {
      ...prev.activityLog,
      [key]: (prev.activityLog[key] ?? 0) + delta,
    };
  };

  const handleOpenChapter = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    setView('chapters');
    setState((prev) => ({
      ...prev,
      lastChapterId: chapterId,
      progress: {
        ...prev.progress,
        [chapterId]: {
          ...(prev.progress[chapterId] ?? emptyChapterProgress()),
          lastVisited: new Date().toISOString(),
        },
      },
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (nextView: AppView) => {
    if (nextView === 'chapters') {
      setSelectedChapterId(null);
    }
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAtlas = (structureId?: string, xray = false) => {
    setAtlasRequest({
      structureId: structureId || 'Hippocampus_L',
      xray,
    });
    setView('atlas');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleRead = (chapterId: string) => {
    setState((prev) => {
      const existing = prev.progress[chapterId] ?? emptyChapterProgress();
      const nextRead = !existing.read;
      return {
        ...prev,
        activityLog: nextRead ? bumpDailyActivity(prev, 2) : prev.activityLog,
        progress: {
          ...prev.progress,
          [chapterId]: {
            ...existing,
            read: nextRead,
          },
        },
      };
    });
  };

  const handleTogglePin = (chapterId: string) => {
    setState((prev) => {
      const pinned = prev.personalization.pinnedChapterIds;
      const nextPins = pinned.includes(chapterId)
        ? pinned.filter((id) => id !== chapterId)
        : [...pinned, chapterId];
      return {
        ...prev,
        personalization: {
          ...prev.personalization,
          pinnedChapterIds: nextPins,
        },
      };
    });
  };

  const handleAddHighlight = (highlight: LessonHighlight) => {
    setState((prev) => ({
      ...prev,
      highlights: [highlight, ...(prev.highlights ?? [])],
    }));
  };

  const handleRemoveHighlight = (highlightId: string) => {
    setState((prev) => ({
      ...prev,
      highlights: (prev.highlights ?? []).filter((h) => h.id !== highlightId),
    }));
  };

  const handleQuizComplete = (
    chapterId: string | 'mock',
    modeLabel: string,
    score: number,
    total: number,
    answeredByChapter: Record<string, { missed: string[] }>,
  ) => {
    setState((prev) => {
      const nextProgress = { ...prev.progress };
      const now = new Date().toISOString();

      if (chapterId !== 'mock') {
        const cur = nextProgress[chapterId] ?? emptyChapterProgress();
        const prevPct =
          cur.quizBestScore !== undefined && cur.quizBestTotal
            ? cur.quizBestScore / cur.quizBestTotal
            : -1;
        const newPct = total > 0 ? score / total : 0;
        nextProgress[chapterId] = {
          ...cur,
          quizAttempts: (cur.quizAttempts ?? 0) + 1,
          quizBestScore: newPct >= prevPct ? score : cur.quizBestScore,
          quizBestTotal: newPct >= prevPct ? total : cur.quizBestTotal,
          lastQuizDate: now,
          missedQuestionIds: answeredByChapter[chapterId]?.missed ?? [],
        };
      } else {
        Object.entries(answeredByChapter).forEach(([chId, info]) => {
          if (chId === 'default') return;
          const cur = nextProgress[chId] ?? emptyChapterProgress();
          const mergedMissed = Array.from(
            new Set([...(cur.missedQuestionIds ?? []), ...info.missed]),
          );
          nextProgress[chId] = {
            ...cur,
            missedQuestionIds: mergedMissed,
          };
        });
      }

      const nextHistory =
        chapterId === 'mock'
          ? [{ date: now, score, total, mode: modeLabel }, ...prev.mockExamHistory].slice(
              0,
              20,
            )
          : prev.mockExamHistory;

      return {
        ...prev,
        progress: nextProgress,
        mockExamHistory: nextHistory,
        activityLog: bumpDailyActivity(prev, total),
      };
    });
  };

  const handleRateCard = (
    chapterId: string,
    cardId: string,
    status: 'known' | 'learning',
  ) => {
    setState((prev) => {
      const cur = prev.progress[chapterId] ?? emptyChapterProgress();
      return {
        ...prev,
        activityLog: bumpDailyActivity(prev, 1),
        progress: {
          ...prev.progress,
          [chapterId]: {
            ...cur,
            cardStatus: {
              ...(cur.cardStatus ?? {}),
              [cardId]: status,
            },
          },
        },
      };
    });
  };

  const handleResetChapterCards = (chapterId: string) => {
    setState((prev) => {
      const cur = prev.progress[chapterId] ?? emptyChapterProgress();
      return {
        ...prev,
        progress: {
          ...prev.progress,
          [chapterId]: {
            ...cur,
            cardStatus: {},
          },
        },
      };
    });
  };

  const handleAddNote = (note: StudyNote) => {
    setState((prev) => ({ ...prev, notes: [note, ...prev.notes] }));
  };

  const handleUpdateNote = (note: StudyNote) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.map((n) => (n.id === note.id ? note : n)),
    }));
  };

  const handleDeleteNote = (noteId: string) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== noteId),
    }));
  };

  const handleImportBackup = async (file: File): Promise<string> => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<StudyState>;
      if (!parsed || typeof parsed !== 'object' || !parsed.personalization) {
        return 'Invalid backup file format.';
      }
      setState({
        version: 1,
        progress: parsed.progress ?? {},
        notes: Array.isArray(parsed.notes) ? parsed.notes : [],
        highlights: Array.isArray(parsed.highlights) ? parsed.highlights : [],
        personalization: parsed.personalization,
        lastChapterId: parsed.lastChapterId ?? 'ch-01',
        activityLog: parsed.activityLog ?? {},
        mockExamHistory: Array.isArray(parsed.mockExamHistory)
          ? parsed.mockExamHistory
          : [],
      });
      return 'Backup restored to local storage.';
    } catch {
      return 'Could not parse backup file. Please choose a valid JSON export.';
    }
  };

  const handleUpdatePersonalization = (next: PersonalizationConfig) => {
    setState((prev) => ({ ...prev, personalization: next }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[var(--gm-ink)]">
      <Header
        activeView={view}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
        onOpenCustomize={() => setCustomizeOpen(true)}
      />

      {storageWarning && (
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-4">
          <p className="border border-[var(--gm-border-strong)]/50 bg-[var(--gm-surface)] px-4 py-2.5 text-xs text-[var(--gm-ink)]">
            {storageWarning}
          </p>
        </div>
      )}

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {view === 'home' && (
          <HomeView
            state={state}
            onOpenChapter={handleOpenChapter}
            onNavigate={handleNavigate}
            onOpenCustomize={() => setCustomizeOpen(true)}
          />
        )}

        {view === 'chapters' && (
          <ChaptersView
            state={state}
            selectedChapterId={selectedChapterId}
            onSelectChapter={(id) => {
              if (id) handleOpenChapter(id);
              else setSelectedChapterId(null);
            }}
            onToggleRead={handleToggleRead}
            onTogglePin={handleTogglePin}
            onOpenAtlas={handleOpenAtlas}
            onAddHighlight={handleAddHighlight}
            onRemoveHighlight={handleRemoveHighlight}
            onQuizComplete={handleQuizComplete}
            onRateCard={handleRateCard}
            onResetChapterCards={handleResetChapterCards}
          />
        )}

        {view === 'atlas' && (
          <div className="space-y-6">
            <div className="border-b border-[var(--gm-border)] pb-5 space-y-2">
              <h1
                className={`text-3xl sm:text-4xl font-semibold text-[var(--gm-ink)] ${
                  state.personalization.headingFont === 'serif'
                    ? 'heading-serif'
                    : 'heading-sans'
                }`}
              >
                3D Brain Atlas
              </h1>
              <p className="text-sm text-[var(--gm-ink-3)] max-w-2xl">
                Open-source MRI-derived human brain (FreeSurfer <em>fsaverage</em>). Color-coded structures with smooth shading—fade the outer cortex to see deep regions, split the hemispheres, or slice along three planes.
              </p>
            </div>
            <BrainViewer3D
              key={`${atlasRequest.structureId}-${atlasRequest.xray}`}
              initialStructureId={atlasRequest.structureId}
              initialXray={atlasRequest.xray}
              theme={theme}
              onOpenChapter={handleOpenChapter}
            />
          </div>
        )}

        {view === 'practice' && (
          <PracticeView
            state={state}
            onQuizComplete={handleQuizComplete}
            onRateCard={handleRateCard}
          />
        )}

        {view === 'notes' && (
          <NotesView
            notes={state.notes}
            onAddNote={handleAddNote}
            onUpdateNote={handleUpdateNote}
            onDeleteNote={handleDeleteNote}
            onExportBackup={() => exportStudyBackup(state)}
            onImportBackup={handleImportBackup}
          />
        )}
      </main>

      <footer className="border-t border-[var(--gm-border)] bg-[var(--gm-header)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[var(--gm-ink-muted)]">
          <p>
            Gray Matter · Created by Yohan Chang · 2019 Irvine Brain Bee syllabus
          </p>
          <p>Saved locally in your browser. 3D model: FreeSurfer fsaverage.</p>
        </div>
      </footer>

      <OfflineIndicator />

      <CustomizeModal
        open={customizeOpen}
        config={state.personalization}
        onChange={handleUpdatePersonalization}
        onClose={() => setCustomizeOpen(false)}
      />
    </div>
  );
}
