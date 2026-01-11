import { rewards, dropRates } from '../data/rewards.js';

export function executeSpin() {
  const roll = Math.random();
  let rarity;

  if (roll < dropRates.legendary) {
    rarity = 'legendary';
  } else if (roll < dropRates.legendary + dropRates.epic) {
    rarity = 'epic';
  } else if (roll < dropRates.legendary + dropRates.epic + dropRates.rare) {
    rarity = 'rare';
  } else {
    rarity = 'common';
  }

  const type = Math.random() < 0.5 ? 'pet' : 'item';
  const pool = rewards[type + 's'][rarity];
  const item = pool[Math.floor(Math.random() * pool.length)];

  return { type, item };
}