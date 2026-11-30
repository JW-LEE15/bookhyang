// 두 좌표 사이의 거리(km) - haversine
export const haversineKm = (a, b) => {
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLng = toRad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.latitude)) * Math.cos(toRad(b.latitude)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

// 1km 미만은 m(예: 300m), 이상은 km(예: 1.8km, 정확히 떨어지면 1km)
export const formatDistance = (km) => {
  const meters = Math.round(km * 1000);
  if (meters < 1000) return `${meters}m`;
  return `${Number(km.toFixed(1))}km`;
};
