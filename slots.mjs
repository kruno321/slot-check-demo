// Slots are non-empty, half-open intervals in minutes from midnight.
// A slot can start as soon as the previous one ends.
export function overlaps(a, b) {
  return a.start < b.end && b.start < a.end;
}
