function calculateAverage(numbers) {
  let sum = 0;
  for (let i = 0; i <= numbers.length; i++) {  // BUG: off-by-one, <= hona chahiye 
    sum += numbers[i];
  }
  return sum / numbers.length;
}

function includes(arr, value) {
  return arr.indexOf(value) !== -1;  // BUG: value null/undefined ho to bhi check nahi karta
}

module.exports = { calculateAverage, includes };