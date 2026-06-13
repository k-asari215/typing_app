import type { Settings } from '../types';

interface Props {
  settings: Settings;
  onUpdate: (s: Settings) => void;
  onBack: () => void;
}

export function SettingsScreen({ settings, onUpdate, onBack }: Props) {
  const toggle = (key: keyof Settings) => {
    onUpdate({ ...settings, [key]: !settings[key] });
  };

  const items: Array<{ key: keyof Settings; label: string; desc: string }> = [
    { key: 'soundEnabled', label: 'Sound Effects', desc: 'Enable click sounds and fever arpeggio' },
    { key: 'keyGuide', label: 'Key Guide', desc: 'Show finger placement hints' },
    { key: 'comboShield', label: 'Combo Shield', desc: 'First mistake keeps your combo (one use per game)' },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0f',
      padding: '2rem',
      color: '#e0e0ff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    }}>
      <div style={{ maxWidth: '500px', width: '100%' }}>
        <button onClick={onBack} style={{
          marginBottom: '1.5rem',
          padding: '0.5rem 1rem',
          background: 'transparent',
          color: '#888',
          border: '1px solid #333',
          borderRadius: '6px',
          cursor: 'pointer',
        }}>Back</button>

        <h2 style={{ color: '#00aaff', letterSpacing: '4px', marginBottom: '2rem' }}>SETTINGS</h2>

        {items.map(({ key, label, desc }) => (
          <div key={key} style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1rem',
            background: '#111122',
            borderRadius: '8px',
            marginBottom: '0.75rem',
            border: '1px solid #1a1a2e',
          }}>
            <div>
              <div style={{ fontWeight: 'bold' }}>{label}</div>
              <div style={{ color: '#888', fontSize: '0.8rem', marginTop: '2px' }}>{desc}</div>
            </div>
            <button
              onClick={() => toggle(key)}
              style={{
                width: '52px',
                height: '28px',
                borderRadius: '14px',
                border: 'none',
                background: settings[key] ? '#00aaff' : '#333',
                cursor: 'pointer',
                position: 'relative',
                transition: 'background 0.2s',
                flexShrink: 0,
              }}
            >
              <div style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                background: '#fff',
                position: 'absolute',
                top: '3px',
                left: settings[key] ? '27px' : '3px',
                transition: 'left 0.2s',
              }} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
