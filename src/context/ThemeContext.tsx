import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';

export type ThemeMode = 'light' | 'dark' | 'system';
export type Accent = 'indigo' | 'emerald' | 'ocean' | 'rose' | 'amber';

export const ACCENTS: { id: Accent; label: string; from: string; to: string }[] = [
  { id: 'indigo', label: 'Indigo', from: '#6366f1', to: '#8b5cf6' },
  { id: 'emerald', label: 'Emerald', from: '#10b981', to: '#0d9488' },
  { id: 'ocean', label: 'Ocean', from: '#0ea5e9', to: '#2563eb' },
  { id: 'rose', label: 'Rose', from: '#f43f5e', to: '#db2777' },
  { id: 'amber', label: 'Amber', from: '#f59e0b', to: '#ea580c' },
];

/** Resolved colours for places CSS variables can't reach (e.g. Recharts SVG attributes). */
export interface ThemeColors {
  accent: string;
  accent2: string;
  heading: string;
  text2: string;
  text3: string;
  border: string;
  surface: string;
  surface2: string;
}

interface ThemeState {
  mode: ThemeMode;
  resolved: 'light' | 'dark';
  accent: Accent;
  colors: ThemeColors;
  setMode: (m: ThemeMode) => void;
  setAccent: (a: Accent) => void;
  toggle: () => void;
}

const STORAGE_KEY = 'cl-theme';
const ThemeCtx = createContext<ThemeState | null>(null);

function readStored(): { mode: ThemeMode; accent: Accent } {
  try {
    const v = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    return {
      mode: ['light', 'dark', 'system'].includes(v.mode) ? v.mode : 'system',
      accent: ACCENTS.some((a) => a.id === v.accent) ? v.accent : 'indigo',
    };
  } catch {
    return { mode: 'system', accent: 'indigo' };
  }
}

const systemDark = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches;

function readColors(): ThemeColors {
  const s = getComputedStyle(document.documentElement);
  const v = (name: string) => s.getPropertyValue(name).trim();
  return {
    accent: v('--accent'),
    accent2: v('--accent-2'),
    heading: v('--heading'),
    text2: v('--text-2'),
    text3: v('--text-3'),
    border: v('--border'),
    surface: v('--surface'),
    surface2: v('--surface-2'),
  };
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(readStored, []);
  const [mode, setModeState] = useState<ThemeMode>(initial.mode);
  const [accent, setAccentState] = useState<Accent>(initial.accent);
  const [sysDark, setSysDark] = useState<boolean>(systemDark());
  const [colors, setColors] = useState<ThemeColors>(() => readColors());
  const resolved: 'light' | 'dark' = mode === 'system' ? (sysDark ? 'dark' : 'light') : mode;

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq) return;
    const on = (e: MediaQueryListEvent) => setSysDark(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = resolved;
    root.dataset.accent = accent;
    setColors(readColors());
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ mode, accent }));
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
  }, [mode, accent, resolved]);

  /** Briefly enable colour transitions so switching feels smooth rather than abrupt. */
  const animate = useCallback(() => {
    const root = document.documentElement;
    root.classList.add('theme-anim');
    window.setTimeout(() => root.classList.remove('theme-anim'), 400);
  }, []);

  const value = useMemo<ThemeState>(
    () => ({
      mode,
      resolved,
      accent,
      colors,
      setMode: (m) => {
        animate();
        setModeState(m);
      },
      setAccent: (a) => {
        animate();
        setAccentState(a);
      },
      toggle: () => {
        animate();
        setModeState(resolved === 'dark' ? 'light' : 'dark');
      },
    }),
    [mode, resolved, accent, colors, animate],
  );

  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeCtx);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
