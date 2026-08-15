const { divide, average } = require('../calculator');

test('divide handles zero', () => {
  expect(divide(10, 0)).toBe(Infinity);
});

test('average is correct', () => {
  expect(average([1, 2, 3, 4])).toBe(2.5);
});