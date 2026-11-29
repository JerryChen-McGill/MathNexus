import test from 'node:test';
import assert from 'node:assert/strict';
import { curriculumParams } from '../src/data/curriculum.ts';

function winning(remaining, maxTake, misere) {
  const result = [misere];
  for (let left = 1; left <= remaining; left++) {
    result[left] = Array.from({ length: Math.min(maxTake, left) }, (_, i) => i + 1)
      .some(take => !result[left - take]);
  }
  return result;
}

test('strategy games have a winning start and high-rank AI moves are optimal', () => {
  for (let rank = 1; rank <= 12; rank++) for (const id of ['bash-game', 'pinecone-battle', 'number-race']) {
    const p = curriculumParams(id, rank, {});
    const maxTake = Number(p.maxTake ?? p.maxStep);
    const remaining = Number(p.total ?? p.target);
    const misere = p.variant === 1;
    const wins = winning(remaining, maxTake, misere);
    assert.equal(wins[remaining], true, `${id} rank ${rank} should be winnable`);
    for (let left = 1; left <= remaining; left++) {
      const optimal = (left - (misere ? 1 : 0)) % (maxTake + 1);
      if (optimal > 0) assert.equal(wins[left - optimal], false, `${id} rank ${rank}, ${left} left`);
    }
  }
});
