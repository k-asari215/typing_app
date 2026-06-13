import type { UserStats } from '../types';

interface Props {
  stats: UserStats;
  onStartQuick: () => void;
  onGoModes: () => void;
  onGoStats: () => void;
  onGoSettings: () => void;
}

export function HomeScreen({ stats, onStartQuick, onGoModes, onGoStats, onGoSettings }: Props) {
  const xpToNext = 500 - (stats.xp % 500);
  const xpProgress = ((stats.xp % 500) / 500) * 100;

  const missions = [
    { label: '500文字打つ', current: stats.todayChars, target: 500 },
    { label: '3セッションこなす', current: stats.todaySessions, target: 3 },
    { label: 'コンボ50達成', current: 0, target: 50 },
  ];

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
      maxWidth: 700,
      margin: '0 auto',
      width: '100%',
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center' }}>
        <h1 style={{
          fontSize: '3rem',
          fontFamily: 'monospace',
          fontWeight: 900,
          letterSpacing: 4,
          color: '#00aaff',
          textShadow: '0 0 20px #00aaff88',
          animation: 'float 3s ease-in-out infinite',
        }}>
          TYPE RUSH
        </h1>
        <p style={{ color: '#6060a0', marginTop: 4 }}>打鍵が、気持ちいい。</p>
      </div>

      {/* Stats bar */}
      <div style={{
        display: 'flex',
        gap: 24,
        background: '#13131f',
        borderRadius: 16,
        padding: '16px 32px',
        width: '100%',
        justifyContent: 'space-around',
        border: '1px solid #1a1a2e',
      }}>
        <StatItem label="🔥 ストリーク" value={`${stats.streak}日`} />
        <StatItem label="⭐ レベル" value={`Lv.${stats.level}`} />
        <StatItem label="💎 XP" value={`${stats.xp}`} />
      </div>

      {/* XP bar */}
      <div style={{ width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.8rem', color: '#6060a0' }}>
          <span>Lv.{stats.level}</span>
          <span>次のレベルまで {xpToNext} XP</span>
        </div>
        <div style={{ height: 8, background: '#1a1a2e', borderRadius: 4, overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            width: `${xpProgress}%`,
            background: 'linear-gradient(90deg, #00aaff, #00ffaa)',
            borderRadius: 4,
            transition: 'width 0.5s ease',
          }} />
        </div>
      </div>

      {/* Main start button */}
      <button
        onClick={onStartQuick}
        style={{
          padding: '20px 60px',
          fontSize: '1.4rem',
          fontWeight: 700,
          background: 'linear-gradient(135deg, #00aaff, #0066ff)',
          color: '#fff',
          borderRadius: 16,
          boxShadow: '0 0 30px #00aaff44',
          transition: 'all 0.2s',
          letterSpacing: 2,
          animation: 'float 3s ease-in-out infinite',
        }}
        onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
        onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
      >
        ▶ 今日の練習
      </button>

      {/* Nav buttons */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
        {[
          { label: '🎮 モード選択', action: onGoModes },
          { label: '📊 スタッツ', action: onGoStats },
          { label: '⚙️ 設定', action: onGoSettings },
        ].map(({ label, action }) => (
          <button
            key={label}
            onClick={action}
            style={{
              padding: '12px 24px',
              background: '#13131f',
              color: '#e0e0ff',
              borderRadius: 10,
              fontSize: '0.95rem',
              border: '1px solid #1a1a2e',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#1a1a2e'; e.currentTarget.style.borderColor = '#00aaff44'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#13131f'; e.currentTarget.style.borderColor = '#1a1a2e'; }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Daily missions */}
      <div style={{ width: '100%', background: '#13131f', borderRadius: 16, padding: 20, border: '1px solid #1a1a2e' }}>
        <h3 style={{ color: '#ffaa00', marginBottom: 12, fontSize: '0.9rem', letterSpacing: 1 }}>📋 デイリーミッション</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {missions.map(m => {
            const pct = Math.min(100, (m.current / m.target) * 100);
            const done = pct >= 100;
            return (
              <div key={m.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: '0.85rem' }}>
                  <span style={{ color: done ? '#00ff88' : '#e0e0ff' }}>{done ? '✓ ' : ''}{m.label}</span>
                  <span style={{ color: '#6060a0' }}>{Math.min(m.current, m.target)} / {m.target}</span>
                </div>
                <div style={{ height: 4, background: '#0a0a0f', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${pct}%`, background: done ? '#00ff88' : '#ffaa00', borderRadius: 2 }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '0.75rem', color: '#6060a0', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#e0e0ff' }}>{value}</div>
    </div>
  );
}
