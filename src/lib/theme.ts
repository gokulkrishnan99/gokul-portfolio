export type ThemeMode = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'gk-theme';

/**
 * Inline script executed in <head> before paint to prevent theme flash (FOUC).
 * Keep exact formatting synchronized with CSP SHA-256 hash generation in scripts/prerender.mjs.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var k='${THEME_STORAGE_KEY}';var s=null;try{s=localStorage.getItem(k);}catch(e){}var t=(s==='light'||s==='dark')?s:(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export function readStoredTheme(): ThemeMode | null {
  try {
    const val = window.localStorage.getItem(THEME_STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

export function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return 'dark';
  }
  const attr = document.documentElement.dataset.theme;
  if (attr === 'light' || attr === 'dark') {
    return attr;
  }
  const stored = readStoredTheme();
  if (stored) {
    return stored;
  }
  try {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function applyTheme(mode: ThemeMode, persist = true): void {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.colorScheme = mode;
  }
  if (persist && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      // Storage disabled or restricted; ignore safely.
    }
  }
}
