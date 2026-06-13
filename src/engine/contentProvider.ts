import type { GameMode } from '../types';
import { timeAttackTexts, comboTexts, stages } from '../data/content';

let usedIndices: Set<number> = new Set();

function getRandomItem<T>(arr: T[], avoid?: Set<number>): { item: T; index: number } {
  let index = Math.floor(Math.random() * arr.length);
  if (avoid && avoid.size < arr.length) {
    while (avoid.has(index)) {
      index = Math.floor(Math.random() * arr.length);
    }
  }
  return { item: arr[index], index };
}

export function getTextForMode(mode: GameMode, stage?: number): string {
  if (mode === 'timeattack') {
    const { item, index } = getRandomItem(timeAttackTexts, usedIndices);
    usedIndices.add(index);
    if (usedIndices.size >= timeAttackTexts.length) usedIndices.clear();
    return item;
  }
  if (mode === 'combo') {
    return getRandomItem(comboTexts).item;
  }
  // practice
  const stageNum = stage ?? 1;
  const stageTexts = stages[stageNum] || stages[1];
  return getRandomItem(stageTexts).item;
}
