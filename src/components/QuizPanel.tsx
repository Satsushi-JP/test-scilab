import { useState } from 'react';
import { useApp } from '../store/context';
import { useTheme } from '../store/theme';
import { QUIZ_LEVELS, DIFFICULTY_CONFIG } from '../data/quizLevels';
import type { Difficulty } from '../types';

export function QuizPanel() {
  const { state, dispatch } = useApp();
  const { theme } = useTheme();
  const [collapsed, setCollapsed] = useState(true);
  const [submitResult, setSubmitResult] = useState<{ ok: boolean; msg: string } | null>(null);
  const [activeDifficulty, setActiveDifficulty] = useState<Difficulty | 'all'>('all');

  if (state.mode !== 'quiz') return null;

  const challenge = state.currentChallenge;

  const filteredLevels = activeDifficulty === 'all'
    ? QUIZ_LEVELS
    : QUIZ_LEVELS.filter(q => q.difficulty === activeDifficulty);

  if (!challenge) {
    return (
      <div className="glass-panel" style={{ padding: 20, borderRadius: 16, textAlign: 'center', background: theme.accentBg, border: `1px solid ${theme.accentBorder}`, backdropFilter: theme.glassBlur, boxShadow: `0 0 24px ${theme.accent}15` }}>
        <p style={{ fontFamily: '"Nunito", sans-serif', fontSize: 16, fontWeight: 800, color: theme.accent }}>All Challenges Complete!</p>
        <p style={{ fontFamily: '"Space Mono", monospace', fontSize: 13, color: theme.textSecondary, marginTop: 6 }}>Score: {state.score}</p>
        <button onClick={() => dispatch({ type: 'SET_LEVEL', payload: 1 })}
          style={{ marginTop: 12, padding: '8px 20px', borderRadius: 12, cursor: 'pointer', fontFamily: '"Nunito", sans-serif', fontSize: 13, fontWeight: 700, background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentLight})`, border: 'none', color: '#ffffff', boxShadow: `0 4px 16px ${theme.accent}30` }}>
          Play Again
        </button>
      </div>
    );
  }

  const total = Object.values(challenge.requiredAtoms).reduce((a, b) => a + b, 0);
  const current = state.placedAtoms.length;
  const atomCounts: Record<string, { have: number; need: number; ok: boolean }> = {};
  for (const [sym, need] of Object.entries(challenge.requiredAtoms)) {
    const have = state.placedAtoms.filter(a => a.element.symbol === sym).length;
    atomCounts[sym] = { have, need, ok: have >= need };
  }
  const diff = DIFFICULTY_CONFIG[challenge.difficulty];

  const alreadyCompleted = state.completedChallenges.includes(challenge.level);

  const handleSubmit = () => {
    if (alreadyCompleted) return;
    dispatch({ type: 'INC_ATTEMPTS' });
    const formula = state.formula;
    if (formula === challenge.targetFormula) {
      const multiplier = challenge.difficulty === 'hard' ? 2 : challenge.difficulty === 'medium' ? 1.5 : 1;
      const pts = Math.round(Math.max(50, 100 + (3 - Math.min(3, state.attempts)) * 25) * multiplier);
      setSubmitResult({ ok: true, msg: `Correct! ${challenge.description} -- +${pts} pts` });
      dispatch({ type: 'ADD_SCORE', payload: pts });
      dispatch({ type: 'COMPLETE_CHALLENGE', payload: challenge.level });
      return;
    }
    if (state.placedAtoms.length === 0) {
      setSubmitResult({ ok: false, msg: 'No atoms placed! Drag atoms from the periodic table first.' });
    } else {
      const wrongAtoms = Object.entries(challenge.requiredAtoms).filter(([sym, need]) =>
        state.placedAtoms.filter(a => a.element.symbol === sym).length !== need
      );
      const extraAtoms = state.placedAtoms.filter(a => !challenge.requiredAtoms[a.element.symbol]);
      let diag = `Not quite! Current: ${formula || '--'}, Target: ${challenge.targetFormula}.`;
      if (wrongAtoms.length) diag += ` ${wrongAtoms.map(([s, n]) => `Need ${n}x${s}`).join(', ')}.`;
      if (extraAtoms.length) diag += ` Remove: ${[...new Set(extraAtoms.map(a => a.element.symbol))].join(', ')}.`;
      setSubmitResult({ ok: false, msg: diag });
    }
  };

  const nextChallenge = QUIZ_LEVELS.find(
    q => q.level > challenge.level && !state.completedChallenges.includes(q.level)
  );

  const diffColors: Record<string, { bg: string; text: string; border: string }> = {
    easy: { bg: theme.isDark ? 'rgba(16,185,129,0.1)' : 'rgba(16,185,129,0.08)', text: '#16a34a', border: theme.isDark ? 'rgba(16,185,129,0.2)' : 'rgba(16,185,129,0.25)' },
    medium: { bg: theme.isDark ? 'rgba(217,119,6,0.1)' : 'rgba(217,119,6,0.08)', text: '#d97706', border: theme.isDark ? 'rgba(217,119,6,0.2)' : 'rgba(217,119,6,0.25)' },
    hard: { bg: theme.isDark ? 'rgba(220,38,38,0.1)' : 'rgba(220,38,38,0.08)', text: '#dc2626', border: theme.isDark ? 'rgba(220,38,38,0.2)' : 'rgba(220,38,38,0.25)' },
  };

  return (
    <div className="glass-panel" style={{ borderRadius: 16, overflow: 'hidden', background: theme.glassBg, border: `1px solid ${theme.glassBorder}`, boxShadow: theme.glassShadow, backdropFilter: theme.glassBlur, WebkitBackdropFilter: theme.glassBlur }}>
      {/* Header */}
      <div onClick={() => setCollapsed(v => !v)}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', cursor: 'pointer', background: theme.glassBgSubtle, borderBottom: collapsed ? 'none' : `1px solid ${theme.glassBorder}` }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: 11, fontFamily: '"Nunito", sans-serif', fontWeight: 800, padding: '3px 10px', borderRadius: 8, background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentLight})`, color: '#ffffff', boxShadow: `0 2px 8px ${theme.accent}30` }}>
            Lvl {challenge.level}
          </span>
          <span style={{ fontSize: 11, fontFamily: '"Nunito", sans-serif', fontWeight: 700, padding: '3px 9px', borderRadius: 8, background: diffColors[challenge.difficulty]?.bg ?? theme.statBg, color: diffColors[challenge.difficulty]?.text ?? theme.textSecondary, border: `1px solid ${diffColors[challenge.difficulty]?.border ?? theme.glassBorder}` }}>
            {diff.emoji} {diff.label}
          </span>
          <span style={{ fontSize: 13, fontFamily: '"Nunito", sans-serif', fontWeight: 700, color: theme.text }}>
            {challenge.description}
          </span>
        </div>
        <span style={{ color: theme.textTertiary, fontSize: 14, display: 'inline-block', transform: collapsed ? 'rotate(-90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>&#x25BE;</span>
      </div>

      {!collapsed && (
        <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>

          {/* Difficulty selector */}
          <div>
            <p style={{ fontFamily: '"Nunito", sans-serif', fontSize: 11, color: theme.textTertiary, letterSpacing: '0.05em', marginBottom: 7, fontWeight: 700, textTransform: 'uppercase' }}>Difficulty</p>
            <div style={{ display: 'flex', gap: 6 }}>
              {(['all', 'easy', 'medium', 'hard'] as const).map(d => {
                const isActive = activeDifficulty === d;
                const dc = d === 'all' ? { bg: theme.statBg, text: theme.textSecondary, border: theme.glassBorder } : (diffColors[d] ?? { bg: theme.statBg, text: theme.textSecondary, border: theme.glassBorder });
                return (
                  <button key={d} onClick={() => setActiveDifficulty(d)}
                    style={{ flex: 1, padding: '6px 0', borderRadius: 10, cursor: 'pointer', fontFamily: '"Nunito", sans-serif', fontSize: 12, fontWeight: 700, transition: 'all 0.2s', background: isActive ? dc.bg : theme.glassBgSubtle, color: isActive ? dc.text : theme.textTertiary, border: `1px solid ${isActive ? dc.border : theme.glassBorder}`, backdropFilter: 'blur(8px)' }}>
                    {d === 'all' ? 'All' : `${d.charAt(0).toUpperCase() + d.slice(1)}`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Atom badges */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {Object.entries(atomCounts).map(([sym, { have, need, ok }]) => (
              <div key={sym} className="glass-panel-subtle" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 12, fontFamily: '"Nunito", sans-serif', fontSize: 13, fontWeight: 700, background: ok ? 'rgba(16,185,129,0.12)' : theme.glassBgSubtle, border: `1px solid ${ok ? 'rgba(16,185,129,0.3)' : theme.glassBorder}`, color: ok ? '#16a34a' : theme.textSecondary, backdropFilter: 'blur(8px)' }}>
                <span style={{ fontWeight: 800 }}>{sym}</span>
                <span style={{ fontSize: 12, opacity: 0.7 }}>{have}/{need}</span>
                {ok && <span style={{ color: '#16a34a', fontWeight: 800 }}>&#x2713;</span>}
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 11, fontFamily: '"Nunito", sans-serif', fontWeight: 700, letterSpacing: '0.05em', color: theme.textTertiary, textTransform: 'uppercase' }}>Atoms Placed</span>
              <span style={{ fontSize: 12, fontFamily: '"Space Mono", monospace', color: theme.textSecondary }}>{current}/{total}</span>
            </div>
            <div style={{ height: 8, background: theme.progressBg, borderRadius: 999, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${Math.min(100, (current / total) * 100)}%`, background: current === total ? `linear-gradient(90deg, ${theme.accent}, #06b6d4)` : theme.accentLight, borderRadius: 999, transition: 'width 0.3s', boxShadow: `0 0 8px ${theme.accent}30` }} />
            </div>
          </div>

          {/* Hint */}
          <div className="glass-panel-subtle" style={{ padding: '10px 14px', background: theme.isDark ? 'rgba(217,119,6,0.08)' : 'rgba(217,119,6,0.06)', border: `1px solid ${theme.isDark ? 'rgba(217,119,6,0.15)' : 'rgba(217,119,6,0.2)'}`, borderRadius: 12, backdropFilter: 'blur(8px)' }}>
            <p style={{ fontFamily: '"Inter", sans-serif', fontSize: 13, color: theme.isDark ? '#fbbf24' : '#92400e', lineHeight: 1.6 }}>Hint: {challenge.hint}</p>
          </div>

          {/* Submit result */}
          {submitResult && (
            <div className="glass-panel-subtle" style={{ padding: '10px 14px', borderRadius: 12, background: submitResult.ok ? 'rgba(16,185,129,0.1)' : 'rgba(220,38,38,0.1)', border: `1px solid ${submitResult.ok ? 'rgba(16,185,129,0.25)' : 'rgba(220,38,38,0.25)'}`, color: submitResult.ok ? '#16a34a' : '#dc2626', backdropFilter: 'blur(8px)' }}>
              <p style={{ fontFamily: '"Inter", sans-serif', fontSize: 13, lineHeight: 1.6 }}>{submitResult.msg}</p>
            </div>
          )}

          {/* Check answer / completion */}
          {alreadyCompleted ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="glass-panel-subtle" style={{ padding: '12px 14px', borderRadius: 14, background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', textAlign: 'center', backdropFilter: 'blur(8px)' }}>
                <p style={{ fontFamily: '"Nunito", sans-serif', fontSize: 13, fontWeight: 800, color: '#16a34a' }}>
                  Challenge Complete!
                </p>
              </div>
              {nextChallenge && (
                <button
                  onClick={() => { dispatch({ type: 'SET_CHALLENGE', payload: nextChallenge }); setSubmitResult(null); }}
                  style={{ padding: 12, borderRadius: 14, color: '#ffffff', fontFamily: '"Nunito", sans-serif', fontWeight: 800, fontSize: 14, cursor: 'pointer', border: 'none', background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentLight})`, transition: 'all 0.25s', boxShadow: `0 4px 16px ${theme.accent}30` }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.boxShadow = `0 6px 24px ${theme.accent}40`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = `0 4px 16px ${theme.accent}30`; }}>
                  Next Challenge (Lvl {nextChallenge.level})
                </button>
              )}
            </div>
          ) : (
            <button onClick={handleSubmit}
              style={{ padding: 12, borderRadius: 14, color: '#ffffff', fontFamily: '"Nunito", sans-serif', fontWeight: 800, fontSize: 14, cursor: 'pointer', border: 'none', background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentLight})`, transition: 'all 0.25s', boxShadow: `0 4px 16px ${theme.accent}30` }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.boxShadow = `0 6px 24px ${theme.accent}40`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = `0 4px 16px ${theme.accent}30`; }}>
              Check Answer
            </button>
          )}

          {/* Level selector */}
          <div>
            <p style={{ fontFamily: '"Nunito", sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', color: theme.textTertiary, marginBottom: 8, textTransform: 'uppercase' }}>
              {activeDifficulty === 'all' ? 'All Levels' : `${activeDifficulty.charAt(0).toUpperCase() + activeDifficulty.slice(1)} Levels`}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {filteredLevels.map(q => {
                const isActive = challenge.level === q.level;
                const isDone = state.completedChallenges.includes(q.level);
                const dc = diffColors[q.difficulty] ?? { bg: theme.statBg, text: theme.textSecondary, border: theme.glassBorder };
                return (
                  <button key={q.level}
                    onClick={() => { dispatch({ type: 'SET_CHALLENGE', payload: q }); setSubmitResult(null); }}
                    title={`${q.description} (${q.difficulty})`}
                    style={{ minWidth: 40, padding: '5px 10px', borderRadius: 10, fontSize: 12, cursor: 'pointer', fontFamily: '"Nunito", sans-serif', fontWeight: 700, transition: 'all 0.2s', background: isActive ? `linear-gradient(135deg, ${theme.accent}, ${theme.accentLight})` : isDone ? dc.bg : theme.glassBgSubtle, color: isActive ? '#ffffff' : isDone ? dc.text : theme.textTertiary, border: isActive ? `1px solid ${theme.accentDark}` : `1px solid ${isDone ? dc.border : theme.glassBorder}`, display: 'flex', alignItems: 'center', gap: 4, boxShadow: isActive ? `0 2px 10px ${theme.accent}30` : 'none' }}>
                    {q.level}
                    {isDone && <span style={{ fontSize: 10, color: dc.text }}>&#x2713;</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
