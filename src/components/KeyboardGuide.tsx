// Finger color mapping following touch-typing convention
// Left: pinky=purple, ring=blue, middle=green, index=yellow
// Right: index=orange, middle=teal, ring=cyan, pinky=pink
// Thumb = space

const FINGER_COLORS: Record<string, string> = {
  lp: '#9b59b6', // left pinky
  lr: '#3498db', // left ring
  lm: '#27ae60', // left middle
  li: '#f39c12', // left index
  ri: '#e67e22', // right index
  rm: '#16a085', // right middle
  rr: '#2980b9', // right ring
  rp: '#8e44ad', // right pinky
  th: '#7f8c8d', // thumb (space)
};

// Key → finger assignment
const KEY_FINGER: Record<string, string> = {
  // Number row
  '`': 'lp', '1': 'lp', '2': 'lr', '3': 'lm', '4': 'li', '5': 'li',
  '6': 'ri', '7': 'ri', '8': 'rm', '9': 'rr', '0': 'rp', '-': 'rp', '=': 'rp',
  // Top row
  'q': 'lp', 'w': 'lr', 'e': 'lm', 'r': 'li', 't': 'li',
  'y': 'ri', 'u': 'ri', 'i': 'rm', 'o': 'rr', 'p': 'rp', '[': 'rp', ']': 'rp', '\\': 'rp',
  // Home row
  'a': 'lp', 's': 'lr', 'd': 'lm', 'f': 'li', 'g': 'li',
  'h': 'ri', 'j': 'ri', 'k': 'rm', 'l': 'rr', ';': 'rp', "'": 'rp',
  // Bottom row
  'z': 'lp', 'x': 'lr', 'c': 'lm', 'v': 'li', 'b': 'li',
  'n': 'ri', 'm': 'ri', ',': 'rm', '.': 'rr', '/': 'rp',
  ' ': 'th',
};

const HOME_KEYS = new Set(['a', 's', 'd', 'f', 'j', 'k', 'l', ';']);

const ROWS: string[][] = [
  ['`','1','2','3','4','5','6','7','8','9','0','-','='],
  ['q','w','e','r','t','y','u','i','o','p','[',']','\\'],
  ['a','s','d','f','g','h','j','k','l',";","'"],
  ['z','x','c','v','b','n','m',',','.','/'],
];

interface Props {
  nextChar?: string; // highlight the finger for next key
  showGuide: boolean;
}

export function KeyboardGuide({ nextChar, showGuide }: Props) {
  if (!showGuide) return null;

  const nextKey = nextChar?.toLowerCase();
  const activeFinger = nextKey ? KEY_FINGER[nextKey] : null;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      alignItems: 'center',
      padding: '12px 16px',
      background: '#0d0d1a',
      borderRadius: 12,
      border: '1px solid #1a1a2e',
      userSelect: 'none',
    }}>
      {ROWS.map((row, ri) => {
        const offsets = [0, 16, 24, 36]; // stagger per row
        return (
          <div key={ri} style={{ display: 'flex', gap: 3, paddingLeft: offsets[ri] }}>
            {row.map(key => {
              const finger = KEY_FINGER[key] || 'lp';
              const isActive = activeFinger !== null && finger === activeFinger;
              const isNextKey = key === nextKey;
              const isHome = HOME_KEYS.has(key);
              const baseColor = FINGER_COLORS[finger];

              return (
                <div
                  key={key}
                  style={{
                    width: key === '\\' ? 44 : 32,
                    height: 30,
                    borderRadius: 5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.7rem',
                    fontFamily: 'monospace',
                    fontWeight: isNextKey ? 700 : 400,
                    background: isNextKey
                      ? baseColor
                      : isActive
                        ? `${baseColor}55`
                        : '#1a1a2e',
                    color: isNextKey ? '#fff' : isActive ? baseColor : '#4a4a7a',
                    border: isHome
                      ? `1px solid ${baseColor}99`
                      : isNextKey
                        ? `1px solid ${baseColor}`
                        : '1px solid #252540',
                    boxShadow: isNextKey ? `0 0 8px ${baseColor}88` : 'none',
                    transition: 'all 0.1s ease',
                    position: 'relative',
                  }}
                >
                  {key.toUpperCase()}
                  {isHome && (
                    <div style={{
                      position: 'absolute',
                      bottom: 3,
                      width: 4,
                      height: 2,
                      borderRadius: 1,
                      background: baseColor,
                      opacity: 0.8,
                    }} />
                  )}
                </div>
              );
            })}
          </div>
        );
      })}

      {/* Space bar */}
      <div style={{
        width: 240,
        height: 26,
        borderRadius: 5,
        background: nextKey === ' '
          ? FINGER_COLORS.th
          : '#1a1a2e',
        border: `1px solid ${nextKey === ' ' ? FINGER_COLORS.th : '#252540'}`,
        marginTop: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: nextKey === ' ' ? '#fff' : '#3a3a5e',
        fontSize: '0.65rem',
        transition: 'all 0.1s ease',
      }}>
        SPACE
      </div>

      {/* Finger color legend */}
      <div style={{
        display: 'flex',
        gap: 6,
        marginTop: 6,
        flexWrap: 'wrap',
        justifyContent: 'center',
      }}>
        {([
          ['lp', '左小'], ['lr', '左薬'], ['lm', '左中'], ['li', '左人'],
          ['ri', '右人'], ['rm', '右中'], ['rr', '右薬'], ['rp', '右小'],
        ] as [string, string][]).map(([f, label]) => (
          <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: '0.65rem', color: '#6060a0' }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: FINGER_COLORS[f] }} />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
