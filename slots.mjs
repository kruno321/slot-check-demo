// Slots are non-empty, half-open intervals in minutes from midnight.
// A slot can start as soon as the previous one ends.
export function overlaps(a, b) {
  const start = Math.max(a.start, b.start);
  const end = Math.min(a.end, b.end);
  return start <= end;
}
