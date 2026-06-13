import type { KeyStat } from '../types';

interface Props {
  keyStats: Record<string, KeyStat>;
}

const ROWS = [
  ['`','1','2','3','4','5','6','7','8','9','0','-','='],
  ['q','w','e','r','t','y','u','i','o','p','[',']','\\'],
  ['a','s','d','f','g','h','j','k','l',';',"'"],
  ['z','x','c','v','b','n','m',',','.','/'],
];

function getColor(stat: KeyStat | undefined): string {
  if (!stat || stat.attempts < 3) return '#1a1a2e';
  const acc = stat.correct / stat.attempts;
  if (acc >= 0.95) return '#00aa44';
  if (acc >= 0.85) return '#44aa00';
  if (acc >= 0.70) return '#aaaa00';
  if (acc >= 0.50) return '#aa5500';
  return '#aa1100';
}

function getTextColor(stat: KeyStat | undefined): string {
  if (!stat || stat.attempts < 3) return '#3a3a5e';
  return '#e0e0ff';
}

export function KeyboardHeatmap({ keyStats }: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
      {ROWS.map((row, ri) => (
        <div key={ri} style={{ display: 'flex', gap: 5, paddingLeft: ri * 12 }}>
          {row.map(key => {
            const stat = keyStats[key];
            const acc = stat && stat.attempts >= 3 ? Math.round((stat.correct / stat.attempts) * 100) : null;
            return (
              <div
                key={key}
                title={acc !== null ? `${key}: ${acc}% (${stat!.attempts}回)` : key}
                style={{
                  width: 36,
                  height: 36,
                  background: getColor(stat),
                  borderRadius: 6,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontFamily: 'monospace',
                  color: getTextColor(stat),
                  border: '1px solid #0a0a0f',
                  transition: 'background 0.3s',
                  cursor: 'default',
                  userSelect: 'none',
                }}
              >
                <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{key.toUpperCase()}</span>
                {acc !== null && <span style={{ fontSize: '0.55rem', opacity: 0.7 }}>{acc}%</span>}
              </div>
            );
          })}
        </div>
      ))}
      {/* Legend */}
      <div style={{ display: 'flex', gap: 12, marginTop: 8, alignItems: 'center', fontSize: '0.75rem', color: '#6060a0' }}>
        <span>苦手</span>
        {['#aa1100','#aa5500','#aaaa00','#44aa00','#00aa44'].map(c => (
          <div key={c} style={{ width: 20, height: 12, background: c, borderRadius: 3 }} />
        ))}
        <span>得意</span>
      </div>
    </div>
  );
}
