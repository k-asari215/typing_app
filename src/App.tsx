import { useState, useCallback } from 'react';
import './App.css';
import type { GameMode, GameResult, GameState, KeyStat, Settings, UserStats } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { HomeScreen } from './components/HomeScreen';
import { ModeSelect } from './components/ModeSelect';
import { PlayScreen } from './components/PlayScreen';
import { ResultScreen } from './components/ResultScreen';
import { StatsScreen } from './components/StatsScreen';
import { SettingsScreen } from './components/SettingsScreen';

const DEFAULT_STATS: UserStats = {
  streak: 0,
  lastPlayDate: '',
  xp: 0,
  level: 1,
  todayChars: 0,
  todaySessions: 0,
  bestResults: { timeattack: null, practice: null, combo: null },
  keyStats: {},
};

const DEFAULT_SETTINGS: Settings = {
  soundEnabled: true,
  keyGuide: true,
  comboShield: false,
};

export default function App() {
  const [screen, setScreen] = useState<GameState>('home');
  const [mode, setMode] = useState<GameMode>('timeattack');
  const [stage, setStage] = useState(1);
  const [lastResult, setLastResult] = useState<GameResult | null>(null);
  const [stats, setStats] = useLocalStorage<UserStats>('typerush_stats', DEFAULT_STATS);
  const [settings, setSettings] = useLocalStorage<Settings>('typerush_settings', DEFAULT_SETTINGS);

  const updateStreak = useCallback(() => {
    const today = new Date().toISOString().slice(0, 10);
    setStats(prev => {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      const newStreak = prev.lastPlayDate === today
        ? prev.streak
        : prev.lastPlayDate === yesterday
          ? prev.streak + 1
          : 1;
      return { ...prev, streak: newStreak, lastPlayDate: today, todaySessions: prev.todaySessions + 1 };
    });
  }, [setStats]);

  const handleComplete = useCallback((result: GameResult) => {
    updateStreak();
    setStats(prev => {
      const xpGain = Math.round(result.score / 10) + (result.rank === 'S' ? 50 : result.rank === 'A' ? 30 : 10);
      const newXp = prev.xp + xpGain;
      const newLevel = Math.floor(newXp / 500) + 1;
      const prevBest = prev.bestResults[result.mode];
      const isBest = !prevBest || result.score > prevBest.score;
      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        todayChars: prev.todayChars + result.kpm,
        bestResults: isBest ? { ...prev.bestResults, [result.mode]: result } : prev.bestResults,
      };
    });
    setLastResult(result);
    setScreen('result');
  }, [updateStreak, setStats]);

  const handleUpdateKeyStats = useCallback((key: string, correct: boolean) => {
    setStats(prev => {
      const existing: KeyStat = prev.keyStats[key] || { attempts: 0, correct: 0 };
      return {
        ...prev,
        keyStats: {
          ...prev.keyStats,
          [key]: { attempts: existing.attempts + 1, correct: existing.correct + (correct ? 1 : 0) },
        },
      };
    });
  }, [setStats]);

  const startMode = (m: GameMode, s?: number) => {
    setMode(m);
    if (s !== undefined) setStage(s);
    setScreen('playing');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {screen === 'home' && (
        <HomeScreen
          stats={stats}
          onStartQuick={() => startMode('timeattack')}
          onGoModes={() => setScreen('modeselect')}
          onGoStats={() => setScreen('stats')}
          onGoSettings={() => setScreen('settings')}
        />
      )}
      {screen === 'modeselect' && (
        <ModeSelect
          onSelect={startMode}
          onBack={() => setScreen('home')}
        />
      )}
      {screen === 'playing' && (
        <PlayScreen
          mode={mode}
          stage={stage}
          settings={settings}
          onComplete={handleComplete}
          onUpdateKeyStats={handleUpdateKeyStats}
          onQuit={() => setScreen('home')}
        />
      )}
      {screen === 'result' && lastResult && (
        <ResultScreen
          result={lastResult}
          bestResult={stats.bestResults[lastResult.mode]}
          onPlayAgain={() => startMode(lastResult.mode, stage)}
          onHome={() => setScreen('home')}
          onModes={() => setScreen('modeselect')}
        />
      )}
      {screen === 'stats' && (
        <StatsScreen
          stats={stats}
          onBack={() => setScreen('home')}
        />
      )}
      {screen === 'settings' && (
        <SettingsScreen
          settings={settings}
          onUpdate={setSettings}
          onBack={() => setScreen('home')}
        />
      )}
    </div>
  );
}
