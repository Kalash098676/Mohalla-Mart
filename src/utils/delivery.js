export function computeDeliveryCharge(distanceKm) {
  if (distanceKm <= 2) return 30;
  const extra = Math.ceil((distanceKm - 2) * 10);
  return 30 + extra;
}
