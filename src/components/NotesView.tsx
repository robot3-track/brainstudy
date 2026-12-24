import { ChangeEvent, DragEvent, useRef, useState } from 'react';
import {
  Download,
  FileText,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { formatBytes, getEstimatedStorageBytes } from '../lib/storage';
import { StudyNote } from '../types/study';

interface NotesViewProps {
  notes: StudyNote[];
  onAddNote: (note: StudyNote) => void;
  onUpdateNote: (note: StudyNote) => void;
  onDeleteNote: (noteId: string) => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => Promise<string>;
}

const MAX_ATTACHMENT_BYTES = 1.2 * 1024 * 1024; // ~1.2 MB safe ceiling for localStorage

export function NotesView({
  notes,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
  onExportBackup,
  onImportBackup,
}: NotesViewProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const backupInputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');
  const [chapterFilter, setChapterFilter] = useState('all');
  const [isDragging, setIsDragging] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [editingNote, setEditingNote] = useState<StudyNote | null>(null);
  const [composerOpen, setComposerOpen] = useState(false);

  // Form fields
  const [title, setTitle] = useState('');
  const [chapterId, setChapterId] = useState('general');
  const [content, setContent] = useState('');
  const [tagsText, setTagsText] = useState('');

  const storageBytes = getEstimatedStorageBytes();

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setStatusMessage(null);

    for (const file of Array.from(files)) {
      const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
      const isText =
        ['txt', 'md', 'markdown', 'csv', 'json', 'log'].includes(ext) ||
        file.type.startsWith('text/');

      if (isText) {
        if (file.size > MAX_ATTACHMENT_BYTES) {
          setStatusMessage(
            `"${file.name}" is too large (${formatBytes(file.size)}). Keep uploaded notes under 1.2 MB for local storage.`,
          );
          continue;
        }
        const text = await file.text();
        const now = new Date().toISOString();
        const newNote: StudyNote = {
          id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          title: file.name.replace(/\.[^.]+$/, ''),
          chapterId: chapterFilter === 'all' ? 'general' : chapterFilter,
          content: text,
          tags: [ext || 'note'],
          sourceFileName: file.name,
          fileType:
            ext === 'md' || ext === 'markdown'
              ? 'markdown'
              : ext === 'csv'
              ? 'csv'
              : ext === 'json'
              ? 'json'
              : 'text',
          createdAt: now,
          updatedAt: now,
        };
        onAddNote(newNote);
        setStatusMessage(`Uploaded "${file.name}" to your local study notes.`);
      } else if (file.type.startsWith('image/') || ext === 'pdf') {
        if (file.size > MAX_ATTACHMENT_BYTES) {
          setStatusMessage(
            `"${file.name}" exceeds the 1.2 MB local storage limit. Try compressing it or pasting key excerpts as text.`,
          );
          continue;
        }
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error('Failed to read file'));
          reader.readAsDataURL(file);
        });
        const now = new Date().toISOString();
        onAddNote({
          id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          title: file.name.replace(/\.[^.]+$/, ''),
          chapterId: chapterFilter === 'all' ? 'general' : chapterFilter,
          content: `Attached file: ${file.name} (${formatBytes(file.size)}). Add summary notes below.`,
          tags: [ext || 'file'],
          sourceFileName: file.name,
          fileType: 'attachment',
          attachmentDataUrl: dataUrl,
          attachmentMime: file.type,
          attachmentSize: file.size,
          createdAt: now,
          updatedAt: now,
        });
        setStatusMessage(`Saved attachment "${file.name}" locally.`);
      } else {
        setStatusMessage(
          `Unsupported file format "${file.name}". Upload .txt, .md, .csv, .json, image, or small .pdf files.`,
        );
      }
    }
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    void handleFiles(e.dataTransfer.files);
  };

  const openNewComposer = () => {
    setEditingNote(null);
    setTitle('');
    setChapterId(chapterFilter === 'all' ? 'general' : chapterFilter);
    setContent('');
    setTagsText('');
    setComposerOpen(true);
  };

  const openEditComposer = (note: StudyNote) => {
    setEditingNote(note);
    setTitle(note.title);
    setChapterId(note.chapterId);
    setContent(note.content);
    setTagsText(note.tags.join(', '));
    setComposerOpen(true);
  };

  const saveComposer = () => {
    if (!title.trim() && !content.trim()) return;
    const tags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    const now = new Date().toISOString();
    if (editingNote) {
      onUpdateNote({
        ...editingNote,
        title: title.trim() || 'Untitled Note',
        chapterId,
        content,
        tags,
        updatedAt: now,
      });
      setStatusMessage('Note updated.');
    } else {
      onAddNote({
        id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: title.trim() || 'Untitled Note',
        chapterId,
        content,
        tags,
        fileType: 'manual',
        createdAt: now,
        updatedAt: now,
      });
      setStatusMessage('Note saved locally.');
    }
    setComposerOpen(false);
    setEditingNote(null);
  };

  const downloadNote = (note: StudyNote) => {
    if (note.attachmentDataUrl && note.sourceFileName) {
      const a = document.createElement('a');
      a.href = note.attachmentDataUrl;
      a.download = note.sourceFileName;
      a.click();
      return;
    }
    const blob = new Blob([`# ${note.title}\n\n${note.content}`], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${note.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'note'}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleBackupSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const msg = await onImportBackup(file);
    setStatusMessage(msg);
    e.target.value = '';
  };

  const filteredNotes = notes.filter((note) => {
    if (chapterFilter !== 'all' && note.chapterId !== chapterFilter) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      note.title.toLowerCase().includes(q) ||
      note.content.toLowerCase().includes(q) ||
      note.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  const getChapterLabel = (id: string) => {
    if (id === 'general') return 'General';
    const ch = CHAPTERS.find((c) => c.id === id);
    return ch ? `Ch. ${ch.number}: ${ch.title}` : 'General';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--gm-border)] pb-6">
        <div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[var(--gm-ink)] heading-serif">
            Study Notes
          </h1>
          <p className="mt-2 text-sm text-[var(--gm-ink-3)] max-w-xl">
            Upload outlines, lecture summaries, or diagram snapshots for reference alongside the 18 chapters. Everything stays in your browser’s local storage ({formatBytes(storageBytes)} used).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={openNewComposer}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium bg-[var(--gm-accent)] text-[var(--gm-accent-ink)] hover:bg-[var(--gm-accent-hover)] transition-colors whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            New note
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium border border-[var(--gm-border-strong)] text-[var(--gm-ink)] hover:bg-[var(--gm-accent)] hover:text-[var(--gm-accent-ink)] transition-colors whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5" />
            Upload file
          </button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".txt,.md,.markdown,.csv,.json,.pdf,image/*"
            onChange={(e) => {
              void handleFiles(e.target.files);
              e.target.value = '';
            }}
            className="hidden"
          />
        </div>
      </div>

      {/* Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        className={`border border-dashed p-6 sm:p-8 text-center transition-colors ${
          isDragging
            ? 'border-[var(--gm-border-strong)] bg-[var(--gm-surface-elev)]'
            : 'border-[var(--gm-border)] bg-[var(--gm-surface)]'
        }`}
      >
        <Upload className="w-5 h-5 mx-auto text-[var(--gm-ink-muted)]" />
        <p className="mt-2 text-sm font-medium text-[var(--gm-ink)]">
          Drop study files here to add them locally
        </p>
        <p className="mt-1 text-xs text-[var(--gm-ink-muted)]">
          Supports .txt, .md, .csv, .json, images, and small .pdf files (up to 1.2 MB each)
        </p>
      </div>

      {statusMessage && (
        <div className="flex items-center justify-between border border-[var(--gm-border)] bg-[var(--gm-surface)] px-4 py-3 text-xs text-[var(--gm-ink)]">
          <span>{statusMessage}</span>
          <button
            onClick={() => setStatusMessage(null)}
            aria-label="Dismiss message"
            className="text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)]"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Composer modal / panel */}
      {composerOpen && (
        <div className="border border-[var(--gm-border-strong)] bg-[var(--gm-surface)] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--gm-border)] pb-3">
            <h2 className="text-base font-semibold text-[var(--gm-ink)]">
              {editingNote ? 'Edit Note' : 'Create Study Note'}
            </h2>
            <button
              onClick={() => setComposerOpen(false)}
              aria-label="Close editor"
              className="text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-xs text-[var(--gm-ink-3)]">Title</span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Cranial Nerves Summary"
                className="w-full px-3 py-2 text-sm border border-[var(--gm-border)] bg-[var(--gm-surface-alt)] focus:border-[var(--gm-border-strong)] outline-none"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs text-[var(--gm-ink-3)]">Chapter</span>
              <select
                value={chapterId}
                onChange={(e) => setChapterId(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--gm-border)] bg-[var(--gm-surface-alt)] focus:border-[var(--gm-border-strong)] outline-none"
              >
                <option value="general">General Study Notes</option>
                {CHAPTERS.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    Ch. {ch.number}: {ch.title}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="block space-y-1">
            <span className="text-xs text-[var(--gm-ink-3)]">Notes</span>
            <textarea
              rows={7}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write or paste your study notes, mnemonics, or exam questions..."
              className="w-full px-3 py-2 text-sm border border-[var(--gm-border)] bg-[var(--gm-surface-alt)] focus:border-[var(--gm-border-strong)] outline-none leading-relaxed font-sans"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs text-[var(--gm-ink-3)]">Labels (comma separated)</span>
            <input
              type="text"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="e.g., anatomy, pathways, review"
              className="w-full px-3 py-2 text-sm border border-[var(--gm-border)] bg-[var(--gm-surface-alt)] focus:border-[var(--gm-border-strong)] outline-none"
            />
          </label>
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={saveComposer}
              className="px-4 py-2 text-xs font-medium bg-[var(--gm-accent)] text-[var(--gm-accent-ink)] hover:bg-[var(--gm-accent-hover)] transition-colors"
            >
              Save note
            </button>
            <button
              onClick={() => setComposerOpen(false)}
              className="px-4 py-2 text-xs font-medium border border-[var(--gm-border)] text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)] transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[var(--gm-ink-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search uploaded notes..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-[var(--gm-border)] bg-[var(--gm-surface)] focus:border-[var(--gm-border-strong)] outline-none"
          />
        </div>
        <select
          value={chapterFilter}
          onChange={(e) => setChapterFilter(e.target.value)}
          aria-label="Filter notes by chapter"
          className="px-3 py-2 text-sm border border-[var(--gm-border)] bg-[var(--gm-surface)] focus:border-[var(--gm-border-strong)] outline-none"
        >
          <option value="all">All chapters ({notes.length})</option>
          <option value="general">General</option>
          {CHAPTERS.map((ch) => (
            <option key={ch.id} value={ch.id}>
              Ch. {ch.number}: {ch.title}
            </option>
          ))}
        </select>
      </div>

      {/* Notes list */}
      {filteredNotes.length === 0 ? (
        <div className="border border-[var(--gm-border)] bg-[var(--gm-surface)] p-10 text-center space-y-2">
          <FileText className="w-6 h-6 mx-auto text-[var(--gm-ink-muted)]" />
          <p className="text-sm font-medium text-[var(--gm-ink)]">No saved notes yet</p>
          <p className="text-xs text-[var(--gm-ink-muted)]">
            Upload a markdown or text file above, or click “New note” to start building your personal binder.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[var(--gm-border)] border-t border-b border-[var(--gm-border)] bg-[var(--gm-surface)]">
          {filteredNotes.map((note) => (
            <article key={note.id} className="p-5 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-[var(--gm-ink-muted)]">
                    {getChapterLabel(note.chapterId)}
                    {note.sourceFileName ? ` · ${note.sourceFileName}` : ''}
                    {' · '}
                    {new Date(note.updatedAt).toLocaleDateString()}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[var(--gm-ink)] heading-serif">
                    {note.title}
                  </h3>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <button
                    onClick={() => openEditComposer(note)}
                    className="text-[var(--gm-ink)] underline underline-offset-4 hover:text-[var(--gm-ink-3)]"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => downloadNote(note)}
                    aria-label={`Download ${note.title}`}
                    className="text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)] inline-flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </button>
                  <button
                    onClick={() => onDeleteNote(note.id)}
                    aria-label={`Delete ${note.title}`}
                    className="text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {note.attachmentDataUrl && note.attachmentMime?.startsWith('image/') && (
                <img
                  src={note.attachmentDataUrl}
                  alt={note.title}
                  className="max-h-72 border border-[var(--gm-border)] object-contain bg-[var(--gm-surface-alt)]"
                />
              )}

              <p className="text-sm text-[var(--gm-ink-2)] whitespace-pre-wrap leading-relaxed max-w-3xl">
                {note.content}
              </p>

              {note.tags.length > 0 && (
                <p className="text-xs text-[var(--gm-ink-muted)]">
                  {note.tags.join(' · ')}
                </p>
              )}
            </article>
          ))}
        </div>
      )}

      {/* Local Backup & Transfer Strip */}
      <div className="border-t border-[var(--gm-border)] pt-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-[var(--gm-ink)]">Local Backup</h3>
          <p className="text-xs text-[var(--gm-ink-muted)] mt-0.5">
            Export or restore your notes, quiz scores, flashcard progress, and home layout as a single JSON file.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onExportBackup}
            className="px-3.5 py-2 text-xs font-medium border border-[var(--gm-border)] text-[var(--gm-ink)] hover:border-[var(--gm-border-strong)] transition-colors whitespace-nowrap"
          >
            Export backup
          </button>
          <button
            onClick={() => backupInputRef.current?.click()}
            className="px-3.5 py-2 text-xs font-medium border border-[var(--gm-border)] text-[var(--gm-ink)] hover:border-[var(--gm-border-strong)] transition-colors whitespace-nowrap"
          >
            Import backup
          </button>
          <input
            ref={backupInputRef}
            type="file"
            accept=".json,application/json"
            onChange={(e) => void handleBackupSelect(e)}
            className="hidden"
          />
        </div>
      </div>
    </div>
  );
}
