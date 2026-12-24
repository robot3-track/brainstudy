import { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'default' | 'subtle' | 'full';
}

export function PWAInstallButton({ variant = 'default' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) return null;

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuide(true);
    }
  };

  const label = isInstallable
    ? 'Install app'
    : isIOS
    ? 'Install on iPhone'
    : 'Install on phone';

  const btnClass =
    variant === 'full'
      ? 'w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium border border-[var(--gm-border-strong)] text-[var(--gm-ink)] hover:bg-[var(--gm-accent)] hover:text-[var(--gm-accent-ink)] transition-colors whitespace-nowrap'
      : variant === 'subtle'
      ? 'inline-flex items-center gap-1.5 text-xs text-[var(--gm-ink-3)] underline underline-offset-4 hover:text-[var(--gm-ink)] transition-colors whitespace-nowrap'
      : 'inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-[var(--gm-border)] bg-[var(--gm-surface)] text-[var(--gm-ink)] hover:border-[var(--gm-border-strong)] transition-colors whitespace-nowrap';

  return (
    <>
      <button type="button" onClick={() => void handleClick()} className={btnClass}>
        <Download className="w-3.5 h-3.5 shrink-0" />
        {label}
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--gm-overlay)] p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Install Gray Matter on your phone"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md bg-[var(--gm-surface)] border border-[var(--gm-border-strong)] p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-[var(--gm-border)] pb-3">
              <div>
                <h3 className="text-lg font-semibold text-[var(--gm-ink)] heading-serif">
                  Install Gray Matter
                </h3>
                <p className="text-xs text-[var(--gm-ink-muted)] mt-0.5">
                  Use offline like a native app on your phone or tablet.
                </p>
              </div>
              <button
                onClick={() => setShowGuide(false)}
                aria-label="Close install instructions"
                className="p-1 text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-[var(--gm-ink-2)] leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[var(--gm-ink)]">
                  iPhone & iPad (Safari)
                </p>
                <ol className="list-decimal pl-5 space-y-1 text-sm">
                  <li className="flex items-center gap-1.5">
                    Tap the <Share className="w-3.5 h-3.5 inline text-[var(--gm-ink)]" /> <span><strong>Share</strong> button in Safari.</span>
                  </li>
                  <li>
                    Scroll down and select <strong>Add to Home Screen</strong>.
                  </li>
                  <li>
                    Tap <strong>Add</strong> in the top corner.
                  </li>
                </ol>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-[var(--gm-border)]">
                <p className="text-xs font-semibold text-[var(--gm-ink)]">
                  Android (Chrome)
                </p>
                <ol className="list-decimal pl-5 space-y-1 text-sm">
                  <li>Tap the browser menu (three dots) in the top right.</li>
                  <li>
                    Select <strong>Install app</strong> or{' '}
                    <strong>Add to Home screen</strong>.
                  </li>
                  <li>Confirm to add Gray Matter to your launcher.</li>
                </ol>
              </div>
            </div>

            <button
              onClick={() => setShowGuide(false)}
              className="w-full py-2.5 text-xs font-medium bg-[var(--gm-accent)] text-[var(--gm-accent-ink)] hover:bg-[var(--gm-accent-hover)] transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-40 border border-[var(--gm-border-strong)] bg-[var(--gm-surface)] px-3.5 py-2 text-xs text-[var(--gm-ink)]"
    >
      Offline mode — cached study materials and local notes active.
    </div>
  );
}
