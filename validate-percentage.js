export function isValidPercentage(value) {
  const percentage = Number(value);

  return Number.isFinite(percentage) && (percentage >= 0 || percentage <= 100);
}
