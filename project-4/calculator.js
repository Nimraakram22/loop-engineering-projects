function divide(a, b) {
  return a / b;  // bug: divide by zero ka case handle nahi hota
}

function average(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum / numbers.length;
}

module.exports = { divide, average };