import type { CharState, Rank } from '../types';

export function buildCharStates(text: string): CharState[] {
  return text.split('').map((char, i) => ({
    char,
    status: i === 0 ? 'current' : 'pending',
  }));
}

export function calculateWPM(correctChars: number, elapsedSeconds: number): number {
  if (elapsedSeconds === 0) return 0;
  return Math.round((correctChars / 5) / (elapsedSeconds / 60));
}

export function calculateKPM(totalKeystrokes: number, elapsedSeconds: number): number {
  if (elapsedSeconds === 0) return 0;
  return Math.round(totalKeystrokes / (elapsedSeconds / 60));
}

export function calculateAccuracy(correct: number, total: number): number {
  if (total === 0) return 100;
  return Math.round((correct / total) * 100);
}

export function getComboMultiplier(combo: number): number {
  if (combo >= 100) return 10;
  if (combo >= 60) return 8;
  if (combo >= 30) return 4;
  if (combo >= 10) return 2;
  return 1;
}

export function isFeverMode(combo: number): boolean {
  return combo >= 100;
}

export function calculateScore(correct: number, multiplier: number): number {
  return correct * multiplier * 10;
}

export function calculateRank(accuracy: number, kpm: number, maxCombo: number): Rank {
  const accScore = accuracy * 0.6;
  const kpmScore = Math.min(kpm / 3, 100) * 0.3;
  const comboScore = Math.min(maxCombo / 2, 100) * 0.1;
  const _total = accScore + kpmScore + comboScore;
  void _total;

  if (accuracy >= 95 && kpm >= 200) return 'S';
  if (accuracy >= 90) return 'A';
  if (accuracy >= 85) return 'B';
  if (accuracy >= 80) return 'C';
  return 'D';
}
