import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../src/data/games.ts', import.meta.url), 'utf8');
const block = source.match(/const math24RankParams:[\s\S]*?= \[([\s\S]*?)\n\];/);
assert.ok(block, '24 point chapter hands exist');
const ranks = [...block[1].matchAll(/\{[^{}]*cards: '([^']+)'[^{}]*\}/g)]
  .map(match => match[1].split('|').map(hand => hand.split(',').map(Number)));

function canReach(numbers, target, integerOnly = false) {
  if (numbers.length === 1) return Math.abs(numbers[0] - target) < 1e-8;
  for (let i = 0; i < numbers.length; i++) for (let j = i + 1; j < numbers.length; j++) {
    const a = numbers[i], b = numbers[j];
    const rest = numbers.filter((_, k) => k !== i && k !== j);
    const candidates = [a + b, a - b, b - a, a * b];
    if (b) candidates.push(a / b);
    if (a) candidates.push(b / a);
    for (const value of candidates) {
      if (integerOnly && !Number.isInteger(value)) continue;
      if (canReach([...rest, value], target, integerOnly)) return true;
    }
  }
  return false;
}

test('every curated 24 point hand is playable', () => {
  assert.equal(ranks.length, 13);
  for (const [rank, hands] of ranks.entries()) {
    assert.equal(hands.length, rank === 0 ? 1 : 5, `chapter ${rank}`);
    for (const hand of hands) assert.ok(canReach(hand, rank === 0 ? 3 : 24), `chapter ${rank}: ${hand}`);
  }
});

test('top chapter requires fractional intermediate arithmetic', () => {
  for (const hand of ranks[12]) assert.equal(canReach(hand, 24, true), false, `too easy: ${hand}`);
});
