// Direct TypeScript port of RulesTest.cs + MeadowSave/Plot JSON round-trip check
import assert from 'node:assert/strict';
import { Plot } from '../src/engine/plot.ts';

function requireCond(ok: boolean, step: string): void {
  assert.ok(ok, step);
}

const p = new Plot();
requireCond(p.restore() && !p.upgrade() && !p.fit(0) && !p.ready, 'Starting plot');

for (let tier = 0; tier <= Plot.MaxStage; tier++) {
  requireCond(p.stage === tier && p.credit === 0 && p.basket === 0, `New tier ${tier}`);
  const start = p.capacity;
  for (let i = 0; i < 4; i++) {
    for (let level = 0; level < 2; level++) {
      const cost = Plot.price(tier, level);
      p.valleyPicked += cost;
      requireCond(p.space >= 0 && p.sell() === cost && p.sell() === 0 && p.credit === cost, `Sell once t=${tier} i=${i} l=${level}`);
      requireCond(p.fit(i) && p.rank(i) === level + 1 && p.credit === 0 && p.restore(), `Fit and restore t=${tier} i=${i} l=${level}`);
    }
    requireCond(!p.fit(i), `Level cap t=${tier} i=${i}`);
  }
  requireCond(
    p.capacity === 2 * start && p.pace < Plot.Beat[tier] && p.distance > Plot.Reach[tier] && p.travel > 1,
    `Benefits tier ${tier}`,
  );
  if (tier === Plot.MaxStage) break;
  while (p.credit < p.next) {
    p.valleyPicked += Math.min(p.space, p.next - p.credit);
    p.sell();
  }
  requireCond(p.upgrade() && p.restore(), `Buy next tool after tier ${tier}`);
}

requireCond(p.fleetRate > Plot.BaseFleetRate && !p.upgrade(), 'Drone ceiling');
p.finalBloom = true;
requireCond(!p.restore(), 'Early daisy');
p.valleyPicked = p.sold = Plot.Ordinary;
requireCond(p.ready && p.restore(), 'Final pick');
p.ranks[0] = 3;
requireCond(!p.restore(), 'Invalid ranks');
p.ranks[0] = 2;
p.sold = 0;
requireCond(!p.restore(), 'Overfilled basket');

// Verify JSON serialization round-trip parity with Unity Plot schema
p.sold = Plot.Ordinary;
const json = JSON.stringify(p.toJSON());
const restored = Plot.fromJSON(JSON.parse(json));
assert.ok(restored && restored.restore() && restored.ready && restored.finalBloom, 'JSON round-trip');

console.log('PASS 8 tiers, 64 fittings, economy, capacities, completion, JSON round-trip and save validation');
