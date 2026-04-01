import { rewards } from './mrpModel.js';

export function calculateTotalReward(path) {
  let total = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const key = `${path[i]}->${path[i + 1]}`;
    total += rewards[key] || 0;
  }
  return total;
}
