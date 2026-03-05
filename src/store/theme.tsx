import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export interface ThemeTokens {
  // Mode
  isDark: boolean;

  // Page & surface
  bg: string;
  surface: string;
  surfaceAlt: string;
  surfaceHover: string;

  // Glass
  glassBg: string;
  glassBlur: string;
  glassBorder: string;
  glassShadow: string;
  glassHighlight: string;
  glassBgStrong: string;
  glassBgSubtle: string;

  // Borders
  border: string;
  borderLight: string;

  // Text
  text: string;
  textSecondary: string;
  textTertiary: string;

  // Accent (teal-cyan)
  accent: string;
  accentDark: string;
  accentLight: string;
  accentBg: string;
  accentBorder: string;

  // Input
  inputBg: string;
  inputBorder: string;

  // Progress bars
  progressBg: string;

  // Shadows & overlay
  shadow: string;
  shadowLg: string;
  overlay: string;

  // Scrollbar
  scrollbarTrack: string;
  scrollbarThumb: string;
  scrollbarThumbHover: string;

  // Toast
  toastBg: string;
  toastBorder: string;
  toastShadow: string;
  toastText: string;

  // Specific semantic
  dangerText: string;
  dangerBg: string;
  dangerBorder: string;

  // Logo
  logoText: string;
  subtitleText: string;

  // Stats / counts label
  statBg: string;
  statText: string;

  // Formula
  formulaBg: string;
  formulaBorder: string;

  // Sandbox
  sandboxBg: string;
  sandboxBgHover: string;
  sandboxBorder: string;
  sandboxBorderHover: string;
  sandboxEmptyIcon: string;
  sandboxDotColor: string;
}

const lightTheme: ThemeTokens = {
  isDark: false,
  bg: 'transparent',
  surface: 'rgba(255,255,255,0.45)',
  surfaceAlt: 'rgba(255,255,255,0.3)',
  surfaceHover: 'rgba(255,255,255,0.6)',

  glassBg: 'rgba(255,255,255,0.35)',
  glassBlur: 'blur(20px)',
  glassBorder: 'rgba(255,255,255,0.5)',
  glassShadow: '0 8px 32px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.6)',
  glassHighlight: 'rgba(255,255,255,0.7)',
  glassBgStrong: 'rgba(255,255,255,0.6)',
  glassBgSubtle: 'rgba(255,255,255,0.2)',

  border: 'rgba(255,255,255,0.4)',
  borderLight: 'rgba(255,255,255,0.25)',

  text: '#1a1a2e',
  textSecondary: '#4a5568',
  textTertiary: '#718096',

  accent: '#0ea5e9',
  accentDark: '#0284c7',
  accentLight: '#38bdf8',
  accentBg: 'rgba(14,165,233,0.1)',
  accentBorder: 'rgba(14,165,233,0.25)',

  inputBg: 'rgba(255,255,255,0.4)',
  inputBorder: 'rgba(255,255,255,0.5)',

  progressBg: 'rgba(255,255,255,0.35)',

  shadow: '0 4px 16px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.5)',
  shadowLg: '0 12px 40px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.5)',
  overlay: 'rgba(0,0,0,0.25)',

  scrollbarTrack: 'rgba(255,255,255,0.2)',
  scrollbarThumb: 'rgba(0,0,0,0.15)',
  scrollbarThumbHover: 'rgba(0,0,0,0.25)',

  toastBg: 'rgba(255,255,255,0.7)',
  toastBorder: '#0ea5e9',
  toastShadow: '0 8px 32px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.5)',
  toastText: '#0c4a6e',

  dangerText: '#ef4444',
  dangerBg: 'rgba(239,68,68,0.08)',
  dangerBorder: 'rgba(239,68,68,0.25)',

  logoText: '#0f172a',
  subtitleText: '#64748b',

  statBg: 'rgba(255,255,255,0.4)',
  statText: '#64748b',

  formulaBg: 'rgba(255,255,255,0.65)',
  formulaBorder: 'rgba(14,165,233,0.3)',

  sandboxBg: 'rgba(255,255,255,0.15)',
  sandboxBgHover: 'rgba(255,255,255,0.25)',
  sandboxBorder: 'rgba(255,255,255,0.3)',
  sandboxBorderHover: '#0ea5e9',
  sandboxEmptyIcon: 'rgba(255,255,255,0.35)',
  sandboxDotColor: 'rgba(0,0,0,0.1)',
};

const darkTheme: ThemeTokens = {
  isDark: true,
  bg: 'transparent',
  surface: 'rgba(15,23,42,0.55)',
  surfaceAlt: 'rgba(15,23,42,0.45)',
  surfaceHover: 'rgba(30,41,59,0.6)',

  glassBg: 'rgba(15,23,42,0.45)',
  glassBlur: 'blur(20px)',
  glassBorder: 'rgba(255,255,255,0.08)',
  glassShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)',
  glassHighlight: 'rgba(255,255,255,0.06)',
  glassBgStrong: 'rgba(15,23,42,0.7)',
  glassBgSubtle: 'rgba(15,23,42,0.3)',

  border: 'rgba(255,255,255,0.08)',
  borderLight: 'rgba(255,255,255,0.05)',

  text: '#e2e8f0',
  textSecondary: '#94a3b8',
  textTertiary: '#64748b',

  accent: '#38bdf8',
  accentDark: '#0ea5e9',
  accentLight: '#7dd3fc',
  accentBg: 'rgba(56,189,248,0.1)',
  accentBorder: 'rgba(56,189,248,0.2)',

  inputBg: 'rgba(15,23,42,0.5)',
  inputBorder: 'rgba(255,255,255,0.1)',

  progressBg: 'rgba(255,255,255,0.08)',

  shadow: '0 4px 16px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.04)',
  shadowLg: '0 12px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04)',
  overlay: 'rgba(0,0,0,0.5)',

  scrollbarTrack: 'rgba(255,255,255,0.03)',
  scrollbarThumb: 'rgba(255,255,255,0.1)',
  scrollbarThumbHover: 'rgba(255,255,255,0.18)',

  toastBg: 'rgba(15,23,42,0.75)',
  toastBorder: '#38bdf8',
  toastShadow: '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
  toastText: '#7dd3fc',

  dangerText: '#f87171',
  dangerBg: 'rgba(248,113,113,0.1)',
  dangerBorder: 'rgba(248,113,113,0.2)',

  logoText: '#f1f5f9',
  subtitleText: '#64748b',

  statBg: 'rgba(255,255,255,0.05)',
  statText: '#64748b',

  formulaBg: 'rgba(15,23,42,0.7)',
  formulaBorder: 'rgba(56,189,248,0.25)',

  sandboxBg: 'rgba(15,23,42,0.25)',
  sandboxBgHover: 'rgba(15,23,42,0.35)',
  sandboxBorder: 'rgba(255,255,255,0.08)',
  sandboxBorderHover: '#38bdf8',
  sandboxEmptyIcon: 'rgba(255,255,255,0.08)',
  sandboxDotColor: 'rgba(255,255,255,0.06)',
};

type ThemeMode = 'light' | 'dark';

interface ThemeContextValue {
  theme: ThemeTokens;
  mode: ThemeMode;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('scilab-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'dark';
  });

  useEffect(() => {
    localStorage.setItem('scilab-theme', mode);
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  const toggleTheme = () => setMode(m => m === 'light' ? 'dark' : 'light');
  const theme = mode === 'dark' ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, mode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
