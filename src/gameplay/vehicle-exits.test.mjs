import assert from 'node:assert/strict';
import test from 'node:test';
import { getSafeVehicleExit } from './vehicle-exits.js';

const empty = [];
const close = (a, b) => Math.abs(a - b) < 1e-9;

test('chooses the first clear side exit at zero heading', () => {
  const exit = getSafeVehicleExit({ x: 0, z: 0 }, 0, empty);
  assert.ok(close(exit.x, 3));
  assert.ok(close(exit.z, 0));
});

test('rotates exit candidates with the vehicle heading', () => {
  const exit = getSafeVehicleExit({ x: 10, z: 20 }, Math.PI / 2, empty);
  assert.ok(close(exit.x, 10));
  assert.ok(close(exit.z, 17));
});

test('skips blocked exits and uses the next clear candidate', () => {
  const bounds = [{ minX: 2.5, maxX: 3.5, minZ: -1, maxZ: 1 }];
  const exit = getSafeVehicleExit({ x: 0, z: 0 }, 0, bounds);
  assert.ok(close(exit.x, -3));
  assert.ok(close(exit.z, 0));
});

test('returns null when all four exit positions are blocked', () => {
  const bounds = [
    { minX: 2, maxX: 4, minZ: -1, maxZ: 1 },
    { minX: -4, maxX: -2, minZ: -1, maxZ: 1 },
    { minX: -1, maxX: 1, minZ: 2, maxZ: 4 },
    { minX: -1, maxX: 1, minZ: -4, maxZ: -2 },
  ];
  assert.equal(getSafeVehicleExit({ x: 0, z: 0 }, 0, bounds), null);
});
