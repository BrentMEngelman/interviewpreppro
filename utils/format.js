export function formatAnswerTime(milliseconds) {
  if (!Number.isFinite(milliseconds) || milliseconds <= 0) return "—";
  return `${(milliseconds / 1000).toFixed(1)}s`;
}
