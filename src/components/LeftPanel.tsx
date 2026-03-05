/* eslint-disable @typescript-eslint/no-explicit-any */
import { useApp } from '../store/context';
import { useTheme } from '../store/theme';
import { PeriodicTablePanel } from './PeriodicTablePanel';
import { QuizPanel } from './QuizPanel';
import { QUIZ_LEVELS } from '../data/quizLevels';

const CARD: React.CSSProperties = { padding: '14px 16px', borderRadius: 16 };

interface LeftPanelProps {
  fullHeight?: boolean;
  isMobile?: boolean;
  isTablet?: boolean;
  onToast?: (msg: string) => void;
}

export function LeftPanel({ fullHeight, isMobile, isTablet, onToast }: LeftPanelProps) {
  const { state, dispatch } = useApp();
  const { theme } = useTheme();

  const feedbackAccent =
    state.feedbackType === 'success' ? '#10b981' :
    state.feedbackType === 'error'   ? '#ef4444' :
    state.feedbackType === 'warning' ? '#f59e0b' : theme.accent;

  const feedbackBg =
    state.feedbackType === 'success' ? (theme.isDark ? 'rgba(16,185,129,0.1)' : 'rgba(16,185,129,0.08)') :
    state.feedbackType === 'error'   ? (theme.isDark ? 'rgba(239,68,68,0.1)' : 'rgba(239,68,68,0.08)') :
    state.feedbackType === 'warning' ? (theme.isDark ? 'rgba(245,158,11,0.1)' : 'rgba(245,158,11,0.08)') : theme.accentBg;

  const glassCard: React.CSSProperties = {
    background: theme.glassBg,
    border: `1px solid ${theme.glassBorder}`,
    backdropFilter: theme.glassBlur,
    WebkitBackdropFilter: theme.glassBlur,
    boxShadow: theme.glassShadow,
  };

  return (
    <div style={{ width: fullHeight ? '100%' : 'min(420px, 38vw)', minWidth: fullHeight ? undefined : 300, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 14, height: '100%', minHeight: 0, overflow: 'hidden' }}>

      {/* Progress */}
      <div className="glass-panel" style={{ ...CARD, ...glassCard, flexShrink: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <span style={{ fontFamily: '"Nunito", sans-serif', fontSize: 12, fontWeight: 800, color: theme.accent, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Progress</span>
          <div style={{ display: 'flex', gap: 10 }}>
            {(['free-play', 'quiz'] as const).map(m => (
              <button key={m} onClick={() => dispatch({ type: 'SET_MODE', payload: m })}
                style={{ padding: '5px 14px', fontSize: 12, fontFamily: '"Nunito", sans-serif', fontWeight: 700, borderRadius: 10, cursor: 'pointer', transition: 'all 0.25s', background: state.mode === m ? (m === 'quiz' ? 'linear-gradient(135deg, #f43f5e, #fb7185)' : `linear-gradient(135deg, ${theme.accent}, ${theme.accentLight})`) : theme.glassBgSubtle, color: state.mode === m ? '#ffffff' : theme.textSecondary, border: state.mode === m ? `1px solid ${m === 'quiz' ? '#e11d48' : theme.accentDark}` : `1px solid ${theme.glassBorder}`, boxShadow: state.mode === m ? `0 4px 12px ${m === 'quiz' ? '#f43f5e' : theme.accent}30` : 'none', backdropFilter: 'blur(8px)' }}>
                {m === 'free-play' ? 'Free Play' : 'Quiz'}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
          <span style={{ fontFamily: '"Space Mono", monospace', fontSize: 13, color: theme.textSecondary }}>Level {state.level}</span>
          <span style={{ fontFamily: '"Nunito", sans-serif', fontSize: 13, fontWeight: 800, color: theme.accent }}>Score: {state.score}</span>
        </div>
        <div style={{ height: 8, background: theme.progressBg, borderRadius: 999, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${(state.completedChallenges.length / QUIZ_LEVELS.length) * 100}%`, background: `linear-gradient(90deg, ${theme.accent}, #06b6d4)`, borderRadius: 999, transition: 'width 0.5s', boxShadow: `0 0 12px ${theme.accent}40` }} />
        </div>
      </div>

      {/* Quiz */}
      <div style={{ maxHeight: 320, overflowY: 'auto', overflowX: 'hidden', borderRadius: 16, flexShrink: 0 }}>
        <QuizPanel />
      </div>

      {/* Feedback */}
      <div className="glass-panel" style={{ ...CARD, background: feedbackBg, border: `1px solid ${feedbackAccent}30`, borderLeft: `4px solid ${feedbackAccent}`, flexShrink: 0, backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}>
        <p style={{ fontFamily: '"Nunito", sans-serif', fontSize: 11, fontWeight: 800, letterSpacing: '0.08em', color: feedbackAccent, marginBottom: 6, textTransform: 'uppercase' }}>Feedback</p>
        <p style={{ fontFamily: '"Inter", sans-serif', fontSize: 13, color: theme.textSecondary, lineHeight: 1.6 }}>{state.feedback}</p>
      </div>

      {/* Touch hint */}
      {(isMobile || isTablet) && (
        <div className="glass-panel" style={{ ...CARD, background: theme.accentBg, border: `1px solid ${theme.accentBorder}`, borderLeft: `4px solid ${theme.accent}`, flexShrink: 0, padding: '10px 14px', backdropFilter: 'blur(12px)' }}>
          <p style={{ fontFamily: '"Inter", sans-serif', fontSize: 12, color: theme.textSecondary, lineHeight: 1.6 }}>
            {isTablet
              ? <><strong style={{ color: theme.accent }}>Tap</strong> any element to add it &middot; <strong style={{ color: theme.accent }}>Drag</strong> it into the sandbox to place precisely</>
              : <><strong style={{ color: theme.accent }}>Tap any element</strong> below to add it to your lab instantly. Long-press for element details.</>
            }
          </p>
        </div>
      )}

      {/* Periodic table */}
      <div className="glass-panel" style={{ flex: 1, minHeight: 0, overflowY: 'auto', overflowX: 'hidden', ...glassCard, borderRadius: 16, maxWidth: '100%', WebkitOverflowScrolling: 'touch' as any }}>
        <div style={{ padding: '14px 16px 16px 16px' }}>
          <p style={{ fontFamily: '"Nunito", sans-serif', fontSize: 12, fontWeight: 800, letterSpacing: '0.05em', color: theme.accent, marginBottom: 12, textTransform: 'uppercase' }}>Periodic Table</p>
          <PeriodicTablePanel onToast={onToast} isMobile={isMobile} isTablet={isTablet} />
        </div>
      </div>
    </div>
  );
}
