/** True when a ray/click hit is close enough to activate the mission contact. */
export function isContactInRange(distance, maxDistance = 6) {
  return Number.isFinite(distance) && Number.isFinite(maxDistance) && distance >= 0 && maxDistance >= 0 && distance <= maxDistance;
}

/** Award the one-time contact reward without allowing repeat payouts. */
export function getContactMissionReward(alreadyCompleted) {
  return alreadyCompleted ? 0 : 250;
}
