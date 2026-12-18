/** Convert first-person WASD axes into a normalized world-space direction. */
export function getWalkVector(yaw, forwardInput, strafeInput) {
  const x = Math.sin(yaw) * forwardInput + Math.cos(yaw) * strafeInput;
  const z = Math.cos(yaw) * forwardInput - Math.sin(yaw) * strafeInput;
  const length = Math.hypot(x, z);
  if (length <= 1) return { x, z };
  return { x: x / length, z: z / length };
}
