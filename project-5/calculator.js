function divide(a, b) {
  if (b === 0) return Infinity;
  return a / b;
}

function subtract(a, b) {
  return a - b;
}

function average(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum / numbers.length;
}

module.exports = { divide, subtract, average };