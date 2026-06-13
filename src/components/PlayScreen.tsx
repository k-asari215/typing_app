import { useTypingGame } from '../hooks/useTypingGame';
import type { GameMode, GameResult, Settings } from '../types';
import { ComboDisplay } from './ComboDisplay';
import { KeyboardGuide } from './KeyboardGuide';

interface Props {
  mode: GameMode;
  stage: number;
  settings: Settings;
  onComplete: (result: GameResult) => void;
  onUpdateKeyStats: (key: string, correct: boolean) => void;
  onQuit: () => void;
}

const MODE_LABELS: Record<GameMode, string> = {
  timeattack: '⚡ タイムアタック',
  practice: '📚 練習',
  combo: '🔥 コンボチャレンジ',
};

export function PlayScreen({ mode, stage, settings, onComplete, onUpdateKeyStats, onQuit }: Props) {
  const game = useTypingGame({ mode, stage, settings, onComplete, onUpdateKeyStats });

  const glowIntensity = Math.min(game.combo * 0.5, 40);
  const bgGlow = game.fever
    ? 'radial-gradient(ellipse at center, #2a003a 0%, #0a0a0f 70%)'
    : `radial-gradient(ellipse at center, rgba(0,100,255,${glowIntensity / 200}) 0%, #0a0a0f 70%)`;

  const containerStyle: React.CSSProperties = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    background: bgGlow,
    transition: 'background 0.5s ease',
    animation: game.wrongFlash ? 'shake 0.15s ease' : 'none',
    ...(game.fever ? { animation: 'feverPulse 1.5s ease-in-out infinite' } : {}),
  };

  return (
    <div style={containerStyle}>
      {/* Top bar */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px 24px',
        background: 'rgba(10,10,15,0.9)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid #1a1a2e',
        zIndex: 100,
      }}>
        <button
          onClick={onQuit}
          style={{ background: 'none', color: '#6060a0', fontSize: '0.9rem' }}
        >
          ✕ 終了
        </button>
        <span style={{ color: '#6060a0', fontSize: '0.85rem' }}>{MODE_LABELS[mode]}</span>
        <div style={{ display: 'flex', gap: 20, fontSize: '0.9rem' }}>
          <span style={{ color: '#00aaff' }}>{game.kpm} <span style={{ color: '#6060a0', fontSize: '0.75rem' }}>KPM</span></span>
          <span style={{ color: '#00ff88' }}>{game.accuracy}% <span style={{ color: '#6060a0', fontSize: '0.75rem' }}>精度</span></span>
          {mode === 'timeattack' && (
            <span style={{ color: game.timeLeft <= 10 ? '#ff4455' : '#ffaa00', fontWeight: 700, fontSize: '1.1rem' }}>
              {game.timeLeft}s
            </span>
          )}
        </div>
      </div>

      {/* Fever overlay */}
      {game.fever && (
        <div style={{
          position: 'fixed',
          inset: 0,
          border: '4px solid',
          animation: 'borderRainbow 0.5s linear infinite',
          pointerEvents: 'none',
          zIndex: 50,
          borderRadius: 0,
        }} />
      )}

      {/* Main game area */}
      <div style={{
        maxWidth: 800,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 32,
        marginTop: 60,
      }}>
        {/* Score */}
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: '2.5rem',
            fontWeight: 900,
            color: game.fever ? 'transparent' : '#ffaa00',
            backgroundImage: game.fever ? 'linear-gradient(90deg,#ff0080,#ff8c00,#ffff00,#00ff80,#00bfff,#8000ff)' : 'none',
            backgroundClip: game.fever ? 'text' : 'unset',
            WebkitBackgroundClip: game.fever ? 'text' : 'unset',
            backgroundSize: '200% 100%',
            animation: game.fever ? 'rainbowShift 1s linear infinite' : 'none',
            fontFamily: 'monospace',
          }}>
            {game.score.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#6060a0', letterSpacing: 2, marginTop: 2 }}>SCORE</div>
        </div>

        {/* Combo */}
        <ComboDisplay combo={game.combo} multiplier={game.multiplier} fever={game.fever} />

        {/* Text display */}
        <div style={{
          background: '#13131f',
          borderRadius: 16,
          padding: '28px 32px',
          border: game.fever ? '1px solid #ff008044' : '1px solid #1a1a2e',
          transition: 'border-color 0.3s',
        }}>
          {!game.started && (
            <div style={{
              textAlign: 'center',
              color: '#6060a0',
              fontSize: '0.9rem',
              marginBottom: 16,
              animation: 'glowPulse 1.5s ease-in-out infinite',
            }}>
              キーを押してスタート
            </div>
          )}
          <div style={{
            fontFamily: 'monospace',
            fontSize: '1.4rem',
            lineHeight: 2,
            letterSpacing: '0.05em',
            wordBreak: 'break-all',
          }}>
            {game.chars.map((c, i) => {
              const isCorrect = c.status === 'correct';
              const isCurrent = c.status === 'current';
              const isWrong = c.status === 'wrong';
              return (
                <span
                  key={i}
                  style={{
                    color: isCorrect ? '#00ff88' : isWrong ? '#ff4455' : isCurrent ? '#fff' : '#3a3a5e',
                    borderBottom: isCurrent ? '2px solid #00aaff' : 'none',
                    animation: isCorrect && game.lastCorrect === i ? 'charPop 0.15s ease' : 'none',
                    display: 'inline-block',
                    minWidth: c.char === ' ' ? '0.5em' : undefined,
                    background: isCurrent ? 'rgba(0,170,255,0.15)' : 'none',
                    borderRadius: 2,
                    transition: 'color 0.1s',
                  }}
                >
                  {c.char === ' ' ? ' ' : c.char}
                </span>
              );
            })}
          </div>
        </div>

        {/* Bottom stats */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 32,
          fontSize: '0.85rem',
          color: '#6060a0',
        }}>
          <span>最大コンボ: <span style={{ color: '#ffaa00' }}>{game.maxCombo}</span></span>
          {game.comboShieldActive && <span style={{ color: '#00aaff' }}>🛡 シールド有効</span>}
          {mode === 'combo' && <span>コンボ: <span style={{ color: '#ff4455' }}>ミスで終了</span></span>}
        </div>

        {/* Keyboard guide */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <KeyboardGuide
            nextChar={game.chars[game.position]?.char}
            showGuide={settings.keyGuide}
          />
        </div>
      </div>
    </div>
  );
}
