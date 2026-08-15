const { calculateAverage, includes } = require('./src/utils');

console.log('--- Testing planted bugs ---');

console.log('\n1. Off-by-one bug in calculateAverage:');
const result = calculateAverage([1, 2, 3, 4]);
console.log(`   Expected: 2.5, Got: ${result}`);
console.log(`   Bug present: ${result !== 2.5 ? 'YES ❌' : 'NO ✅'}`);

console.log('\n2. Missing null check in includes:');
try {
  const result2 = includes([1, 2, 3], null);
  console.log(`   Result: ${result2} (should safely return false)`);
} catch (e) {
  console.log(`   Crashed: ${e.message}`);
}