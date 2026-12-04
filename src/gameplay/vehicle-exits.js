/**
 * Find the first clear vehicle exit in world space.
 * The collision bounds are axis-aligned building footprints.
 */
export function getSafeVehicleExit(position, heading, bounds) {
  const rightX = Math.cos(heading);
  const rightZ = -Math.sin(heading);
  const forwardX = Math.sin(heading);
  const forwardZ = Math.cos(heading);
  const candidates = [
    { x: position.x + rightX * 3, z: position.z + rightZ * 3 },
    { x: position.x - rightX * 3, z: position.z - rightZ * 3 },
    { x: position.x + forwardX * 3.5, z: position.z + forwardZ * 3.5 },
    { x: position.x - forwardX * 3.5, z: position.z - forwardZ * 3.5 },
  ];
  return candidates.find(({ x, z }) => !bounds.some((b) =>
    x + 0.34 > b.minX && x - 0.34 < b.maxX &&
    z + 0.34 > b.minZ && z - 0.34 < b.maxZ
  )) ?? null;
}
