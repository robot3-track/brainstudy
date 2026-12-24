import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AppView } from '../types/study';
import { LogoMark } from './LogoMark';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  activeView: AppView;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (view: AppView) => void;
  onOpenCustomize: () => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'chapters', label: 'Chapters' },
  { id: 'atlas', label: '3D Atlas' },
  { id: 'practice', label: 'Practice' },
  { id: 'notes', label: 'Notes' },
];

export function Header({
  activeView,
  theme,
  onToggleTheme,
  onNavigate,
  onOpenCustomize,
}: HeaderProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNav = (view: AppView) => {
    onNavigate(view);
    setSidebarOpen(false);
  };

  useEffect(() => {
    if (!sidebarOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [sidebarOpen]);

  return (
    <>
      <header className="sticky top-0 z-30 bg-[var(--gm-header)] backdrop-blur-sm border-b border-[var(--gm-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand mark & title */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 text-[var(--gm-ink)] whitespace-nowrap shrink-0"
          >
            <LogoMark className="w-7 h-7 shrink-0" />
            <span className="text-lg font-semibold tracking-tight heading-serif">
              Gray Matter
            </span>
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            className="hidden md:flex items-center gap-7"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`text-sm py-1 border-b transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-[var(--gm-border-hover)] text-[var(--gm-ink)] font-medium'
                      : 'border-transparent text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)] hover:border-[var(--gm-border-strong)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Theme toggle + Customize on desktop; Theme toggle + Sidebar menu button on mobile */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
              title={
                theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
              className="p-2 text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)] border border-transparent hover:border-[var(--gm-border)] transition-colors min-w-[38px] min-h-[38px] flex items-center justify-center"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCustomize}
              className="hidden md:inline-flex px-4 py-2 text-xs font-medium bg-[var(--gm-accent)] text-[var(--gm-accent-ink)] hover:bg-[var(--gm-accent-hover)] transition-colors whitespace-nowrap shrink-0"
            >
              Customize
            </button>

            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation sidebar"
              aria-expanded={sidebarOpen}
              className="md:hidden p-2 -mr-1 text-[var(--gm-ink)] min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* True right-side slide-in navigation drawer with dark fade backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* Dark fade backdrop */}
          <div
            className="absolute inset-0 bg-[var(--gm-overlay)] gm-fade-in"
            onClick={() => setSidebarOpen(false)}
          />

          {/* Side panel */}
          <aside className="relative z-10 w-72 max-w-[84vw] h-full bg-[var(--gm-surface)] border-l border-[var(--gm-border)] flex flex-col justify-between p-5 gm-slide-in-right shadow-[0_0_48px_rgba(0,0,0,0.45)]">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[var(--gm-border)] pb-4">
                <div className="flex items-center gap-2.5 text-[var(--gm-ink)]">
                  <LogoMark className="w-6 h-6 shrink-0" />
                  <span className="text-base font-semibold heading-serif">
                    Gray Matter
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close navigation sidebar"
                  className="p-2 -mr-2 text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)] min-w-[40px] min-h-[40px] flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col divide-y divide-[var(--gm-border-sub)]">
                {NAV_ITEMS.map((item) => {
                  const active = activeView === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className={`text-left px-2 py-3.5 text-sm transition-colors flex items-center justify-between ${
                        active
                          ? 'font-semibold text-[var(--gm-ink)]'
                          : 'text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span
                          className="w-1.5 h-1.5 bg-[var(--gm-border-hover)]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-2.5 border-t border-[var(--gm-border)] pt-4">
              <button
                type="button"
                onClick={onToggleTheme}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-xs font-medium border border-[var(--gm-border)] bg-[var(--gm-surface-alt)] text-[var(--gm-ink)] hover:border-[var(--gm-border-strong)] transition-colors"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5" />
                    Light mode
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5" />
                    Dark mode
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  onOpenCustomize();
                }}
                className="w-full py-2.5 text-xs font-medium bg-[var(--gm-accent)] text-[var(--gm-accent-ink)] hover:bg-[var(--gm-accent-hover)] transition-colors"
              >
                Customize home page
              </button>

              <PWAInstallButton variant="full" />
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
