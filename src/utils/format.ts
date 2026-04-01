export function formatCurrency(value: number) {
  return `Rs ${value.toFixed(2)}`;
}

export function formatDistance(value: number) {
  return `${value.toFixed(1)} km`;
}

export function formatMinutes(value: number) {
  return `${value} min`;
}

export function clampProgress(value: number) {
  return Math.max(0, Math.min(1, value));
}

export function delay(ms = 650) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
