import { useEffect, useState } from 'react';

const SECTION_TO_NAV: Array<{ id: string; navLabel: string }> = [
  { id: 'about', navLabel: 'About' },
  { id: 'expertise', navLabel: 'About' },
  { id: 'experience', navLabel: 'Experience' },
  { id: 'projects', navLabel: 'Projects' },
  { id: 'certifications', navLabel: 'Certifications' },
  { id: 'site-testing', navLabel: 'Certifications' },
  { id: 'contact-cta', navLabel: 'Contact' },
];

function getInitialLabelFromHash(pathname: string, hash: string): string | null {
  if (pathname !== '/') return null;
  const cleanHash = hash.replace(/^#/, '');
  const matched = SECTION_TO_NAV.find((entry) => entry.id === cleanHash);
  return matched ? matched.navLabel : 'Home';
}

/**
 * Tracks the currently visible homepage section so the sticky header highlight
 * follows both downward and upward scrolling seamlessly.
 */
export function useHomeScrollSpy(pathname: string, hash: string): string | null {
  const [activeLabel, setActiveLabel] = useState<string | null>(() =>
    getInitialLabelFromHash(pathname, hash),
  );

  useEffect(() => {
    if (pathname !== '/') {
      setActiveLabel(null);
      return undefined;
    }

    let rafId = 0;

    const computeActive = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;

      if (scrollTop + winHeight >= docHeight - 48 && docHeight > winHeight) {
        setActiveLabel('Contact');
        return;
      }

      const triggerY = scrollTop + 64 + Math.min(winHeight * 0.25, 220);
      let current = 'Home';

      for (const entry of SECTION_TO_NAV) {
        const el = document.getElementById(entry.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollTop;
        if (top <= triggerY) {
          current = entry.navLabel;
        }
      }

      setActiveLabel(current);
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [pathname, hash]);

  return activeLabel;
}
