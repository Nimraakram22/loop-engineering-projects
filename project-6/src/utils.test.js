const { calculateAverage, includes } = require('./utils');

test('calculateAverage works correctly', () => {
  expect(calculateAverage([1, 2, 3, 4])).toBe(2.5);
});

test('includes finds existing value', () => {
  expect(includes([1, 2, 3], 2)).toBe(true);
});

test('includes handles null gracefully', () => {
  expect(includes([1, 2, 3], null)).toBe(false);
});