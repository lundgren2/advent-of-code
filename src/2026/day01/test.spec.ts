import {part1} from './part1';
import {part2} from './part2';
import input from './input.txt';

describe('Advent of Code 2026 - Day 01', () => {
  const testInput = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;
  describe('part 1', () => {
    test('should output correct from test input', () => {
      expect(part1(testInput)).toBe(186276);
    });
    test('should output correct from input', () => {
      expect(part1(input)).toBe(138371296);
    });
  });

  describe('part 2', () => {
    test('should output correct from test input (part2)', () => {
      expect(part2(testInput)).toBe(193050);
    });
    test('should output correct from input (part2)', () => {
      expect(part2(input)).toBe(445611491);
    });
  });
});
