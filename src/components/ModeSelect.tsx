import type { GameMode } from '../types';

interface Props {
  onSelect: (mode: GameMode, stage?: number) => void;
  onBack: () => void;
}

const modes = [
  {
    id: 'timeattack' as GameMode,
    icon: '⚡',
    title: 'タイムアタック',
    sub: '60秒',
    desc: '制限時間内にスコアを最大化。ランクを狙え！',
    color: '#00aaff',
  },
  {
    id: 'practice' as GameMode,
    icon: '📚',
    title: '練習モード',
    sub: 'カリキュラム',
    desc: '段階的なカリキュラムで運指を固める。',
    color: '#00ff88',
  },
  {
    id: 'combo' as GameMode,
    icon: '🔥',
    title: 'コンボチャレンジ',
    sub: 'ミスで終了',
    desc: '1ミスで終了。最大コンボを狙え！',
    color: '#ffaa00',
  },
];

const stages = [
  { num: 0, label: 'Stage 0', title: 'ホームポジション', desc: 'ASDF / JKL; のみ' },
  { num: 1, label: 'Stage 1', title: '上段・下段', desc: '全QWERTY配列' },
  { num: 2, label: 'Stage 2', title: '全アルファベット', desc: 'ランダム英字列' },
  { num: 3, label: 'Stage 3', title: '英単語', desc: '実在英単語' },
  { num: 4, label: 'Stage 4', title: '記号・数字', desc: 'プログラマ向け' },
  { num: 6, label: 'Stage 6', title: '実戦', desc: '実文章ミックス' },
];

export function ModeSelect({ onSelect, onBack }: Props) {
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
        <h2 style={{ fontSize: '1.5rem', color: '#e0e0ff' }}>モード選択</h2>
      </div>

      {/* Main modes */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 40 }}>
        {modes.map(m => (
          <button
            key={m.id}
            onClick={() => onSelect(m.id)}
            style={{
              background: '#13131f',
              border: `1px solid ${m.color}22`,
              borderRadius: 16,
              padding: '24px 20px',
              textAlign: 'left',
              transition: 'all 0.2s',
              color: '#e0e0ff',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = `${m.color}11`;
              e.currentTarget.style.borderColor = `${m.color}66`;
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = `0 8px 24px ${m.color}22`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = '#13131f';
              e.currentTarget.style.borderColor = `${m.color}22`;
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ fontSize: '2rem', marginBottom: 8 }}>{m.icon}</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: m.color }}>{m.title}</div>
            <div style={{ fontSize: '0.8rem', color: '#6060a0', marginBottom: 8 }}>{m.sub}</div>
            <div style={{ fontSize: '0.85rem', color: '#a0a0cc' }}>{m.desc}</div>
          </button>
        ))}
      </div>

      {/* Practice stages */}
      <h3 style={{ color: '#6060a0', fontSize: '0.85rem', letterSpacing: 2, marginBottom: 16 }}>PRACTICE STAGES</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 10 }}>
        {stages.map(s => (
          <button
            key={s.num}
            onClick={() => onSelect('practice', s.num)}
            style={{
              background: '#13131f',
              border: '1px solid #1a1a2e',
              borderRadius: 10,
              padding: '14px 16px',
              textAlign: 'left',
              color: '#e0e0ff',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = '#00ff8844';
              e.currentTarget.style.background = '#0a2020';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = '#1a1a2e';
              e.currentTarget.style.background = '#13131f';
            }}
          >
            <div style={{ fontSize: '0.7rem', color: '#00ff88', letterSpacing: 1, marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 600 }}>{s.title}</div>
            <div style={{ fontSize: '0.8rem', color: '#6060a0', marginTop: 2 }}>{s.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
