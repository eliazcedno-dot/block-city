import assert from 'node:assert/strict';
import test from 'node:test';
import { getWalkVector } from './player-movement.js';

const close = (a, b) => Math.abs(a - b) < 1e-9;

test('W walks forward along +Z at zero yaw', () => {
  const v = getWalkVector(0, 1, 0);
  assert.ok(close(v.x, 0)); assert.ok(close(v.z, 1));
});
test('D strafes right along +X at zero yaw', () => {
  const v = getWalkVector(0, 0, 1);
  assert.ok(close(v.x, 1)); assert.ok(close(v.z, 0));
});
test('movement follows camera yaw', () => {
  const v = getWalkVector(Math.PI / 2, 1, 0);
  assert.ok(close(v.x, 1)); assert.ok(close(v.z, 0));
});
test('diagonal movement is normalized to prevent faster sprinting', () => {
  const v = getWalkVector(0, 1, 1);
  assert.ok(close(Math.hypot(v.x, v.z), 1));
});
test('zero input remains stationary', () => {
  assert.deepEqual(getWalkVector(1.2, 0, 0), { x: 0, z: 0 });
});
