import {
  ChapterProgress,
  HomeModuleConfig,
  PersonalizationConfig,
  StudyState,
} from '../types/study';

const STORAGE_KEY = 'gray-matter-study-state-v1';

export const DEFAULT_HOME_MODULES: HomeModuleConfig[] = [
  { id: 'overview', label: 'Progress Summary', visible: true },
  { id: 'continue', label: 'Continue Studying', visible: true },
  { id: 'pinned', label: 'Pinned Chapters', visible: true },
  { id: 'atlas-preview', label: 'Interactive 3D Preview', visible: true },
  { id: 'mastery', label: 'Chapter Mastery Table', visible: true },
  { id: 'notes-recent', label: 'Recent Uploaded Notes', visible: true },
];

export const DEFAULT_PERSONALIZATION: PersonalizationConfig = {
  studentName: '',
  targetExamDate: '',
  targetExamLabel: 'Irvine Brain Bee',
  dailyGoalItems: 20,
  theme: 'dark',
  headingFont: 'serif',
  readingSize: 'standard',
  density: 'comfortable',
  pinnedChapterIds: ['ch-01', 'ch-04', 'ch-15'],
  modules: DEFAULT_HOME_MODULES,
};

export function createDefaultState(): StudyState {
  return {
    version: 1,
    progress: {},
    notes: [],
    highlights: [],
    personalization: {
      ...DEFAULT_PERSONALIZATION,
      pinnedChapterIds: [...DEFAULT_PERSONALIZATION.pinnedChapterIds],
      modules: DEFAULT_HOME_MODULES.map((m) => ({ ...m })),
    },
    lastChapterId: 'ch-01',
    activityLog: {},
    mockExamHistory: [],
  };
}

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function emptyChapterProgress(): ChapterProgress {
  return {
    read: false,
    quizAttempts: 0,
    missedQuestionIds: [],
    cardStatus: {},
  };
}

export function loadStudyState(): StudyState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<StudyState>;
    const defaults = createDefaultState();

    // Ensure any new modules are merged safely without losing saved order
    const savedModules = Array.isArray(parsed.personalization?.modules)
      ? parsed.personalization.modules
      : [];
    const seenIds = new Set(savedModules.map((m) => m.id));
    const mergedModules = [
      ...savedModules.filter((m) =>
        DEFAULT_HOME_MODULES.some((dm) => dm.id === m.id),
      ),
      ...DEFAULT_HOME_MODULES.filter((dm) => !seenIds.has(dm.id)).map((m) => ({
        ...m,
      })),
    ];

    return {
      version: 1,
      progress: parsed.progress ?? {},
      notes: Array.isArray(parsed.notes) ? parsed.notes : [],
      highlights: Array.isArray(parsed.highlights) ? parsed.highlights : [],
      personalization: {
        ...defaults.personalization,
        ...(parsed.personalization ?? {}),
        pinnedChapterIds: Array.isArray(parsed.personalization?.pinnedChapterIds)
          ? parsed.personalization.pinnedChapterIds
          : defaults.personalization.pinnedChapterIds,
        modules: mergedModules.length > 0 ? mergedModules : defaults.personalization.modules,
      },
      lastChapterId: parsed.lastChapterId ?? defaults.lastChapterId,
      activityLog: parsed.activityLog ?? {},
      mockExamHistory: Array.isArray(parsed.mockExamHistory)
        ? parsed.mockExamHistory
        : [],
    };
  } catch {
    return createDefaultState();
  }
}

export function saveStudyState(state: StudyState): { ok: boolean; error?: string } {
  try {
    const serialized = JSON.stringify(state);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    return { ok: true };
  } catch (err) {
    const message =
      err instanceof DOMException && err.name === 'QuotaExceededError'
        ? 'Local browser storage is full. Remove a large attachment or export a backup to free space.'
        : 'Could not save to local browser storage.';
    return { ok: false, error: message };
  }
}

export function getEstimatedStorageBytes(): number {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? new Blob([raw]).size : 0;
  } catch {
    return 0;
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function computeStreak(activityLog: Record<string, number>): number {
  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 365; i++) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, '0');
    const d = String(cursor.getDate()).padStart(2, '0');
    const key = `${y}-${m}-${d}`;
    if ((activityLog[key] ?? 0) > 0) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else if (i === 0) {
      // Allow today to be zero if user studied yesterday
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function exportStudyBackup(state: StudyState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `gray-matter-backup-${getTodayKey()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
