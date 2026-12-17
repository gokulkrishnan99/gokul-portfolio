import { X } from 'lucide-react';
import { useEffect, useRef, type RefObject } from 'react';
import { Link } from 'react-router';
import { profile } from '../../data/profile';
import { ResumeAction } from '../ui/ResumeAction';
import { NAV_ITEMS } from './navItems';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
  isItemActive: (label: string, to: string, matchPrefix?: string) => boolean;
}

export function MobileMenu({ isOpen, onClose, triggerRef, isItemActive }: MobileMenuProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      closeBtnRef.current?.focus();

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onClose();
          return;
        }
        if (event.key !== 'Tab' || !drawerRef.current) return;

        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = prevOverflow;
        document.removeEventListener('keydown', handleKeyDown);
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
    return undefined;
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      id="mobile-navigation-drawer"
    >
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs"
        aria-hidden="true"
        onClick={onClose}
      />
      <div
        ref={drawerRef}
        id="mobile-drawer-panel"
        className="fixed top-0 right-0 bottom-0 z-10 flex h-dvh w-full max-w-xs flex-col justify-between overflow-y-auto border-l border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-2xl"
      >
        <div>
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
            <span className="font-mono-label text-xs uppercase text-[var(--accent)]">
              Navigation
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Primary mobile">
            <ul className="mt-5 space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const active = isItemActive(item.label, item.to, item.matchPrefix);
                return (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      onClick={() => {
                        onClose();
                        if (item.to === '/' && window.location.pathname === '/') {
                          window.scrollTo({ top: 0 });
                        }
                      }}
                      aria-current={active ? 'page' : undefined}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-medium transition-colors no-underline ${
                        active
                          ? 'bg-[var(--accent-tint)] text-[var(--accent)] border border-[var(--accent-border)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active ? (
                        <span className="font-mono-label text-[11px] uppercase">Active</span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="space-y-3 border-t border-[var(--border-subtle)] pt-5">
          <ResumeAction variant="primary" />
          <p className="font-mono-label text-[11px] text-[var(--text-muted)]">
            {profile.remoteReadiness}
          </p>
        </div>
      </div>
    </div>
  );
}
