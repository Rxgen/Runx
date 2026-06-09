/** e.g. 12.34 km — distance with unit inline */
export function formatKm(metres: number, decimals = 2): string {
  return `${(metres / 1000).toFixed(decimals)} km`;
}
