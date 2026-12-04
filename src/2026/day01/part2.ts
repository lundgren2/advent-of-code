export function part2(input: string) {
  const counts: Record<string, number> = {};

  input
    .trim()
    .split('\n')
    .forEach(item => (counts[item] = (counts[item] ?? 0) + 1));

  const [a, b, c] = Object.keys(counts)
    .sort((a, b) => counts[a] - counts[b])
    .map(Number);

  return a * b * c;
}
