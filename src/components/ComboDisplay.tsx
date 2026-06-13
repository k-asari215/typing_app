
interface Props {
  combo: number;
  multiplier: number;
  fever: boolean;
}

export function ComboDisplay({ combo, multiplier, fever }: Props) {
  if (combo === 0) return null;

  return (
    <div style={{
      textAlign: 'center',
      animation: 'comboBounce 0.3s ease',
      position: 'relative',
    }}>
      <div style={{
        fontSize: fever ? '3rem' : '2rem',
        fontWeight: 'bold',
        color: fever ? 'transparent' : '#ffaa00',
        backgroundImage: fever ? 'linear-gradient(90deg, #ff0080, #ff8c00, #ffff00, #00ff80, #00bfff, #8000ff)' : 'none',
        backgroundClip: fever ? 'text' : 'unset',
        WebkitBackgroundClip: fever ? 'text' : 'unset',
        backgroundSize: '200% 100%',
        animation: fever ? 'comboBounce 0.3s ease, rainbowShift 1s linear infinite' : 'comboBounce 0.3s ease',
        transition: 'all 0.2s',
      }}>
        {combo} COMBO
      </div>
      <div style={{
        fontSize: '1rem',
        color: '#ffaa00',
        opacity: 0.8,
      }}>
        x{multiplier} {fever ? '🔥 FEVER!' : ''}
      </div>
    </div>
  );
}
