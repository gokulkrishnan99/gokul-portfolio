import { Menu } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { profile } from '../../data/profile';
import { useHomeScrollSpy } from '../../hooks/useHomeScrollSpy';
import { MobileMenu } from './MobileMenu';
import { NAV_ITEMS } from './navItems';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const { pathname, hash } = useLocation();
  const activeHomeSection = useHomeScrollSpy(pathname, hash);
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const isItemActive = useCallback(
    (label: string, to: string, matchPrefix?: string) => {
      if (pathname === '/' && activeHomeSection) {
        return label === activeHomeSection;
      }
      if (to.startsWith('/#')) {
        const targetHash = to.slice(1);
        return pathname === '/' && hash === targetHash;
      }
      if (to === '/') {
        return pathname === '/' && !hash;
      }
      if (matchPrefix) {
        return pathname === matchPrefix || pathname.startsWith(`${matchPrefix}/`);
      }
      return pathname === to;
    },
    [pathname, hash, activeHomeSection],
  );

  const handleHomeClick = useCallback(() => {
    if (pathname === '/') {
      window.scrollTo({ top: 0 });
    }
  }, [pathname]);

  const handleClose = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--header-bg)] backdrop-blur-md">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-xl focus:bg-[var(--accent)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[var(--accent-contrast)]"
        >
          Skip to main content
        </a>

        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            onClick={handleHomeClick}
            className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-xl pr-2 no-underline"
          >
            {profile.avatar ? (
              <span className="inline-flex h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-[var(--accent-border)] bg-[var(--bg-elevated)]">
                <picture>
                  <source srcSet={profile.avatar} type="image/webp" />
                  <img
                    src={profile.avatarFallback ?? profile.avatar}
                    alt=""
                    width={36}
                    height={36}
                    decoding="async"
                    className="h-9 w-9 object-cover object-top"
                  />
                </picture>
              </span>
            ) : (
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--bg-elevated)] font-mono-label text-xs font-bold text-[var(--accent)] transition-colors group-hover:bg-[var(--accent-tint)]">
                {profile.monogram}
              </span>
            )}
            <span className="flex flex-col">
              <span className="text-sm font-bold tracking-tight text-[var(--text-primary)]">
                {profile.displayName}
              </span>
              <span className="hidden font-mono-label text-[10px] uppercase text-[var(--text-muted)] sm:block">
                SDET · AI QA Systems
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const active = isItemActive(item.label, item.to, item.matchPrefix);
                return (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      onClick={item.to === '/' ? handleHomeClick : undefined}
                      aria-current={active ? 'page' : undefined}
                      className={`relative inline-flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 no-underline ${
                        active
                          ? 'text-[var(--accent)] bg-[var(--accent-tint)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
                      }`}
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        onClose={handleClose}
        triggerRef={triggerRef}
        isItemActive={isItemActive}
      />
    </>
  );
}
