import type { GameResult, Rank } from '../types';

interface Props {
  result: GameResult;
  bestResult: GameResult | null;
  onPlayAgain: () => void;
  onHome: () => void;
  onModes: () => void;
}

const RANK_COLORS: Record<Rank, string> = {
  S: '#ffff00',
  A: '#00ff88',
  B: '#00aaff',
  C: '#ffaa00',
  D: '#6060a0',
};

const RANK_MESSAGES: Record<Rank, string> = {
  S: '完璧！神業レベル！',
  A: '素晴らしい！',
  B: 'いい感じ！',
  C: '練習あるのみ！',
  D: '次はもっとうまくいく！',
};

export function ResultScreen({ result, bestResult, onPlayAgain, onHome, onModes }: Props) {
  const isNewBest = !bestResult || result.score > bestResult.score;
  const rankColor = RANK_COLORS[result.rank];

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      animation: 'fadeIn 0.5s ease',
      gap: 32,
      maxWidth: 600,
      margin: '0 auto',
      width: '100%',
    }}>
      {/* Rank */}
      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontSize: '8rem',
          fontWeight: 900,
          fontFamily: 'monospace',
          color: rankColor,
          textShadow: `0 0 40px ${rankColor}88, 0 0 80px ${rankColor}44`,
          animation: 'rankReveal 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
          lineHeight: 1,
        }}>
          {result.rank}
        </div>
        <div style={{ color: rankColor, fontSize: '1.1rem', marginTop: 8 }}>{RANK_MESSAGES[result.rank]}</div>
        {isNewBest && (
          <div style={{
            marginTop: 12,
            background: '#ffaa0022',
            border: '1px solid #ffaa0066',
            color: '#ffaa00',
            padding: '6px 16px',
            borderRadius: 20,
            fontSize: '0.9rem',
            display: 'inline-block',
            animation: 'float 1.5s ease-in-out infinite',
          }}>
            🏆 新記録！
          </div>
        )}
      </div>

      {/* Stats */}
      <div style={{
        background: '#13131f',
        borderRadius: 20,
        padding: '28px 40px',
        width: '100%',
        border: '1px solid #1a1a2e',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 24,
      }}>
        <StatRow label="スコア" value={result.score.toLocaleString()} color="#ffaa00" big />
        <StatRow label="KPM" value={`${result.kpm}`} color="#00aaff" big />
        <StatRow label="精度" value={`${result.accuracy}%`} color="#00ff88" />
        <StatRow label="最大コンボ" value={`${result.maxCombo}`} color="#ff4455" />
        {bestResult && (
          <>
            <div style={{ gridColumn: '1/-1', height: 1, background: '#1a1a2e' }} />
            <StatRow label="ベスト KPM" value={`${bestResult.kpm}`} color="#4060a0" />
            <StatRow label="ベスト スコア" value={bestResult.score.toLocaleString()} color="#4060a0" />
          </>
        )}
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          onClick={onPlayAgain}
          style={{
            padding: '14px 32px',
            fontSize: '1rem',
            fontWeight: 700,
            background: 'linear-gradient(135deg, #00aaff, #0066ff)',
            color: '#fff',
            borderRadius: 12,
            boxShadow: '0 0 20px #00aaff44',
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          ▶ もう一回
        </button>
        <button
          onClick={onModes}
          style={{
            padding: '14px 24px',
            fontSize: '1rem',
            background: '#13131f',
            color: '#e0e0ff',
            borderRadius: 12,
            border: '1px solid #1a1a2e',
          }}
          onMouseEnter={e => (e.currentTarget.style.borderColor = '#00aaff44')}
          onMouseLeave={e => (e.currentTarget.style.borderColor = '#1a1a2e')}
        >
          モード選択
        </button>
        <button
          onClick={onHome}
          style={{
            padding: '14px 24px',
            fontSize: '1rem',
            background: '#13131f',
            color: '#6060a0',
            borderRadius: 12,
            border: '1px solid #1a1a2e',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = '#e0e0ff')}
          onMouseLeave={e => (e.currentTarget.style.color = '#6060a0')}
        >
          ホーム
        </button>
      </div>
    </div>
  );
}

function StatRow({ label, value, color, big }: { label: string; value: string; color: string; big?: boolean }) {
  return (
    <div>
      <div style={{ fontSize: '0.75rem', color: '#6060a0', marginBottom: 4, letterSpacing: 1 }}>{label}</div>
      <div style={{ fontSize: big ? '2rem' : '1.4rem', fontWeight: 700, color, fontFamily: 'monospace' }}>{value}</div>
    </div>
  );
}
