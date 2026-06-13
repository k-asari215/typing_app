import { useState, useEffect, useCallback, useRef } from 'react';
import type { CharState, GameMode, GameResult, Settings } from '../types';
import { buildCharStates, calculateWPM, calculateKPM, calculateAccuracy, getComboMultiplier, isFeverMode, calculateRank } from '../engine/typingEngine';
import { getTextForMode } from '../engine/contentProvider';
import { playCorrect, playWrong, playFever } from '../engine/audioEngine';

interface UseTypingGameProps {
  mode: GameMode;
  stage?: number;
  settings: Settings;
  onComplete: (result: GameResult) => void;
  onUpdateKeyStats: (key: string, correct: boolean) => void;
}

export function useTypingGame({ mode, stage, settings, onComplete, onUpdateKeyStats }: UseTypingGameProps) {
  const [chars, setChars] = useState<CharState[]>([]);
  const [position, setPosition] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [, setCorrectCount] = useState(0);
  const [, setTotalCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(mode === 'timeattack' ? 60 : 0);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [wrongFlash, setWrongFlash] = useState(false);
  const [lastCorrect, setLastCorrect] = useState<number | null>(null);
  const [comboShieldActive, setComboShieldActive] = useState(settings.comboShield);
  const [feverTriggered, setFeverTriggered] = useState(false);

  const startTimeRef = useRef<number>(0);
  const keystrokesRef = useRef(0);
  const correctRef = useRef(0);
  const totalRef = useRef(0);
  const comboRef = useRef(0);
  const maxComboRef = useRef(0);
  const scoreRef = useRef(0);
  const positionRef = useRef(0);
  const finishedRef = useRef(false);
  const textRef = useRef('');

  const initGame = useCallback(() => {
    const text = getTextForMode(mode, stage);
    textRef.current = text;
    const cs = buildCharStates(text);
    setChars(cs);
    setPosition(0);
    positionRef.current = 0;
    setCombo(0);
    comboRef.current = 0;
    setMaxCombo(0);
    maxComboRef.current = 0;
    setScore(0);
    scoreRef.current = 0;
    setCorrectCount(0);
    correctRef.current = 0;
    setTotalCount(0);
    totalRef.current = 0;
    setTimeLeft(mode === 'timeattack' ? 60 : 0);
    setStarted(false);
    setFinished(false);
    finishedRef.current = false;
    setWrongFlash(false);
    setLastCorrect(null);
    setComboShieldActive(settings.comboShield);
    setFeverTriggered(false);
    keystrokesRef.current = 0;
    startTimeRef.current = 0;
  }, [mode, stage, settings.comboShield]);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const finishGame = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setFinished(true);
    const elapsed = (Date.now() - startTimeRef.current) / 1000 || 1;
    const acc = calculateAccuracy(correctRef.current, totalRef.current);
    const kpm = calculateKPM(keystrokesRef.current, elapsed);
    const wpm = calculateWPM(correctRef.current, elapsed);
    const rank = calculateRank(acc, kpm, maxComboRef.current);
    onComplete({
      wpm,
      kpm,
      accuracy: acc,
      maxCombo: maxComboRef.current,
      score: scoreRef.current,
      rank,
      timestamp: Date.now(),
      mode,
    });
  }, [mode, onComplete]);

  // Timer for time attack
  useEffect(() => {
    if (mode !== 'timeattack' || !started || finished) return;
    const interval = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(interval);
          finishGame();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [mode, started, finished, finishGame]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (finishedRef.current) return;
    if (e.key === 'Tab' || e.key === 'F5') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const validKeys = /^[ -~]$/;
    if (!validKeys.test(e.key) && e.key !== ' ') return;

    e.preventDefault();

    if (!started) {
      setStarted(true);
      startTimeRef.current = Date.now();
    }

    const currentPos = positionRef.current;
    const text = textRef.current;
    if (currentPos >= text.length) return;

    const expected = text[currentPos];
    const isCorrect = e.key === expected;

    keystrokesRef.current++;
    totalRef.current++;
    setTotalCount(totalRef.current);

    onUpdateKeyStats(expected, isCorrect);

    if (isCorrect) {
      correctRef.current++;
      setCorrectCount(correctRef.current);

      const newCombo = comboRef.current + 1;
      comboRef.current = newCombo;
      setCombo(newCombo);

      if (newCombo > maxComboRef.current) {
        maxComboRef.current = newCombo;
        setMaxCombo(newCombo);
      }

      const multiplier = getComboMultiplier(newCombo);
      scoreRef.current += multiplier * 10;
      setScore(scoreRef.current);

      if (settings.soundEnabled) playCorrect(newCombo);
      if (navigator.vibrate) navigator.vibrate(10);

      // Fever trigger
      if (isFeverMode(newCombo) && !feverTriggered) {
        setFeverTriggered(true);
        if (settings.soundEnabled) playFever();
      } else if (!isFeverMode(newCombo)) {
        setFeverTriggered(false);
      }

      setLastCorrect(currentPos);
      setTimeout(() => setLastCorrect(null), 150);

      const newPos = currentPos + 1;
      positionRef.current = newPos;
      setPosition(newPos);

      setChars(prev => {
        const next = [...prev];
        next[currentPos] = { ...next[currentPos], status: 'correct' };
        if (newPos < next.length) {
          next[newPos] = { ...next[newPos], status: 'current' };
        }
        return next;
      });

      if (newPos >= text.length) {
        if (mode === 'practice' || mode === 'combo') {
          finishGame();
        } else {
          // Load more text for time attack
          const newText = getTextForMode(mode, stage);
          textRef.current = text + ' ' + newText;
          const newChars = buildCharStates(text + ' ' + newText);
          // preserve existing correct statuses
          const merged = newChars.map((c, i) => {
            if (i < newPos) return { ...c, status: 'correct' as const };
            if (i === newPos) return { ...c, status: 'current' as const };
            return c;
          });
          setChars(merged);
        }
      }
    } else {
      if (settings.soundEnabled) playWrong();
      if (navigator.vibrate) navigator.vibrate([0, 50, 100]);

      setWrongFlash(true);
      setTimeout(() => setWrongFlash(false), 300);

      if (mode === 'combo') {
        finishGame();
        return;
      }

      if (comboShieldActive && comboRef.current > 0) {
        setComboShieldActive(false);
        // Shield used, don't reset combo
      } else {
        comboRef.current = 0;
        setCombo(0);
        setFeverTriggered(false);
      }

      setChars(prev => {
        const next = [...prev];
        next[currentPos] = { ...next[currentPos], status: 'wrong' };
        return next;
      });
      setTimeout(() => {
        setChars(prev => {
          const next = [...prev];
          if (next[currentPos]?.status === 'wrong') {
            next[currentPos] = { ...next[currentPos], status: 'current' };
          }
          return next;
        });
      }, 200);
    }
  }, [started, settings, comboShieldActive, feverTriggered, mode, stage, finishGame, onUpdateKeyStats]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const accuracy = calculateAccuracy(correctRef.current, totalRef.current);
  const elapsed = started ? (Date.now() - startTimeRef.current) / 1000 : 0;
  const kpm = calculateKPM(keystrokesRef.current, elapsed);
  const multiplier = getComboMultiplier(combo);
  const fever = isFeverMode(combo);

  return {
    chars,
    position,
    combo,
    maxCombo,
    score,
    accuracy,
    kpm,
    timeLeft,
    started,
    finished,
    wrongFlash,
    lastCorrect,
    multiplier,
    fever,
    comboShieldActive,
    initGame,
  };
}
