// Mirrors SnowChecks.cs — validates 500 seeded layouts, blizzard refill, clue gating, win, and timeout
import assert from 'node:assert/strict';
import { SnowRun } from '../src/engine/snowRun.ts';

for (let seed = 1; seed <= 500; seed++) {
  const s = new SnowRun(seed);
  const unique = new Set([s.flower, s.clues[0], s.clues[1], s.clues[2]]);
  assert.equal(unique.size, 4, `Distinct items for seed ${seed}`);
  assert.equal(s.clueCount, 0);
  assert.ok(!s.finished && !s.won && !s.blizzard);
  // Cannot inspect buried tiles
  assert.equal(s.inspect(s.flower), 0);
  assert.equal(s.inspect(s.clues[0]), 0);
}

const run = new SnowRun(42);
// Clear flower before clues -> still cannot collect
run.clear(run.flower, 2);
assert.ok(run.depth[run.flower] <= 0.04);
assert.equal(run.inspect(run.flower), 0);

// Clear and collect all 3 letters
for (let i = 0; i < 3; i++) {
  const c = run.clues[i];
  run.clear(c, 2);
  assert.equal(run.inspect(c), i + 1);
  assert.equal(run.inspect(c), 0);
}
assert.equal(run.clueCount, 3);

// Blizzard starts at 33s and refills cleared patches while preserving letters
run.tick(34);
assert.ok(run.blizzard);
const beforeDepth = run.depth[run.flower];
run.tick(4);
assert.ok(run.depth[run.flower] > beforeDepth, 'Blizzard refills snow');
assert.equal(run.clueCount, 3, 'Letters stay safe');

// Clear flower again and win
run.clear(run.flower, 2);
assert.equal(run.inspect(run.flower), 4);
assert.ok(run.won && run.finished);

// Timeout check
const timed = new SnowRun(7);
timed.tick(SnowRun.Duration + 10);
assert.ok(timed.finished && !timed.won && timed.elapsed === SnowRun.Duration);

console.log('PASS 500 seeded Snow Surprise layouts, blizzard refill, clue gating, win, and timeout');
