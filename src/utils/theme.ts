export type ThemeMode = 'light' | 'dark' | 'system';

export function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = localStorage.getItem('lmc_theme_mode');
    if (saved === 'light' || saved === 'dark' || saved === 'system') {
      return saved;
    }
    const oldSaved = localStorage.getItem('lmc_theme');
    if (oldSaved === 'light' || oldSaved === 'dark') {
      return oldSaved;
    }
  } catch {
    // fallback if localStorage restricted
  }
  // Default to Powder Blue + Cream Light theme
  return 'light';
}

export function applyTheme(mode: ThemeMode): 'light' | 'dark' {
  if (typeof document === 'undefined') return 'light';
  const root = document.documentElement;

  const effectiveTheme: 'light' | 'dark' = mode === 'system' ? getSystemTheme() : mode;

  if (effectiveTheme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  root.setAttribute('data-theme', effectiveTheme);
  root.setAttribute('data-theme-mode', mode);

  try {
    localStorage.setItem('lmc_theme_mode', mode);
    localStorage.setItem('lmc_theme', effectiveTheme);
  } catch {
    // ignore
  }

  return effectiveTheme;
}

export function setupSystemThemeListener(callback: (effective: 'light' | 'dark') => void): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const handler = (e: MediaQueryListEvent) => {
    const currentMode = getInitialTheme();
    if (currentMode === 'system') {
      const effective = e.matches ? 'dark' : 'light';
      applyTheme('system');
      callback(effective);
    }
  };

  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  } else if ('addListener' in mediaQuery) {
    (mediaQuery as any).addListener(handler);
    return () => (mediaQuery as any).removeListener(handler);
  }

  return () => {};
}
