import type { UserStats } from '../types';
import { KeyboardHeatmap } from './KeyboardHeatmap';

interface Props {
  stats: UserStats;
  onBack: () => void;
}

export function StatsScreen({ stats, onBack }: Props) {
  const weakKeys = Object.entries(stats.keyStats)
    .filter(([, s]) => s.attempts >= 5)
    .map(([key, s]) => ({ key, acc: Math.round((s.correct / s.attempts) * 100), attempts: s.attempts }))
    .sort((a, b) => a.acc - b.acc)
    .slice(0, 5);

  const best = stats.bestResults;

  return (
    <div style={{
      minHeight: '100vh',
      padding: '40px 20px',
      maxWidth: 800,
      margin: '0 auto',
      animation: 'fadeIn 0.4s ease',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
        <button onClick={onBack} style={{ background: 'none', color: '#6060a0', fontSize: '1.2rem' }}>← 戻る</button>
        <h2 style={{ fontSize: '1.5rem', color: '#e0e0ff' }}>スタッツ</h2>
      </div>

      {/* Overview */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
        gap: 12,
        marginBottom: 32,
      }}>
        {[
          { label: '🔥 ストリーク', value: `${stats.streak}日` },
          { label: '⭐ レベル', value: `Lv.${stats.level}` },
          { label: '💎 累計XP', value: `${stats.xp}` },
          { label: '📅 今日', value: `${stats.todaySessions}回` },
        ].map(({ label, value }) => (
          <div key={label} style={{
            background: '#13131f',
            borderRadius: 12,
            padding: '16px',
            textAlign: 'center',
            border: '1px solid #1a1a2e',
          }}>
            <div style={{ fontSize: '0.75rem', color: '#6060a0', marginBottom: 6 }}>{label}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'monospace', color: '#e0e0ff' }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Best results */}
      <h3 style={{ color: '#6060a0', fontSize: '0.85rem', letterSpacing: 2, marginBottom: 12 }}>ベスト記録</h3>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 12,
        marginBottom: 32,
      }}>
        {(['timeattack', 'practice', 'combo'] as const).map(mode => {
          const r = best[mode];
          const modeLabel = { timeattack: '⚡ タイムアタック', practice: '📚 練習', combo: '🔥 コンボ' }[mode];
          return (
            <div key={mode} style={{
              background: '#13131f',
              borderRadius: 12,
              padding: '16px',
              border: '1px solid #1a1a2e',
            }}>
              <div style={{ fontSize: '0.8rem', color: '#6060a0', marginBottom: 8 }}>{modeLabel}</div>
              {r ? (
                <>
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#ffaa00', fontFamily: 'monospace' }}>{r.rank}</div>
                  <div style={{ fontSize: '0.85rem', color: '#00aaff', marginTop: 4 }}>{r.kpm} KPM</div>
                  <div style={{ fontSize: '0.8rem', color: '#6060a0' }}>{r.accuracy}% 精度</div>
                </>
              ) : (
                <div style={{ color: '#3a3a5e', fontSize: '0.85rem' }}>未プレイ</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Weak keys */}
      {weakKeys.length > 0 && (
        <>
          <h3 style={{ color: '#6060a0', fontSize: '0.85rem', letterSpacing: 2, marginBottom: 12 }}>弱点キー Top{weakKeys.length}</h3>
          <div style={{ display: 'flex', gap: 10, marginBottom: 32, flexWrap: 'wrap' }}>
            {weakKeys.map(({ key, acc, attempts }) => (
              <div key={key} style={{
                background: '#2a0a0a',
                border: '1px solid #aa110044',
                borderRadius: 10,
                padding: '10px 16px',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '1.5rem', fontFamily: 'monospace', fontWeight: 700, color: '#ff4455' }}>
                  {key.toUpperCase()}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#aa4444' }}>{acc}%</div>
                <div style={{ fontSize: '0.7rem', color: '#6060a0' }}>{attempts}回</div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Heatmap */}
      <h3 style={{ color: '#6060a0', fontSize: '0.85rem', letterSpacing: 2, marginBottom: 16 }}>キーヒートマップ</h3>
      <div style={{
        background: '#13131f',
        borderRadius: 16,
        padding: '24px',
        border: '1px solid #1a1a2e',
        overflowX: 'auto',
      }}>
        <KeyboardHeatmap keyStats={stats.keyStats} />
      </div>
    </div>
  );
}
