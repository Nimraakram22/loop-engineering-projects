# Progress Log

## 2026-08-16

Found 3 open TODO comments in `src/app.js` that are not yet recorded:

1. **Line 1**: `// TODO: add input validation for email field` - Need to add validation for the email field in `processUser` function
2. **Line 6**: `// TODO: handle null case here` - Need to handle null/undefined case in `getAge` function
3. **Line 11**: `// TODO: optimize this loop, it's O(n^2)` - The `findDuplicates` function uses `arr.indexOf` inside filter, making it O(n²). Could be optimized using a Set or Map for O(n) complexity.