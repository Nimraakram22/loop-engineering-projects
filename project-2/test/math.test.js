const { add, subtract, multiply } = require('../math');

test('add works', () => {
  expect(add(2, 3)).toBe(5);
});

test('subtract works', () => {
  expect(subtract(5, 2)).toBe(3);
});

test('multiply works', () => {
  expect(multiply(4, 3)).toBe(12);
});