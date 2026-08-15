const { divide, subtract, average } = require('../calculator');

test('divide handles zero', () => {
  expect(divide(10, 0)).toBe(Infinity);
});

test('subtract is correct', () => {
  expect(subtract(10, 4)).toBe(6);
});

test('average is correct', () => {
  expect(average([1, 2, 3, 4])).toBe(2.5);
});