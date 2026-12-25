import assert from 'node:assert/strict';
import test from 'node:test';
import { getContactMissionReward, isContactInRange } from './contact-interaction.js';

test('contact interaction accepts hits inside six units', () => {
  assert.equal(isContactInRange(0), true);
  assert.equal(isContactInRange(5.99), true);
  assert.equal(isContactInRange(6), true);
});
test('contact interaction rejects out-of-range and invalid distances', () => {
  for (const distance of [6.01, -1, Infinity, NaN]) assert.equal(isContactInRange(distance), false);
});
test('contact interaction supports an explicit range', () => {
  assert.equal(isContactInRange(3, 3), true);
  assert.equal(isContactInRange(3.01, 3), false);
});
test('first mission completion awards $250 exactly once', () => {
  assert.equal(getContactMissionReward(false), 250);
  assert.equal(getContactMissionReward(true), 0);
});
