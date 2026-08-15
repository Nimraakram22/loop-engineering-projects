export const meta = {
  name: 'fix-calculator-bugs',
  description: 'Fix divide, subtract, and average bugs in calculator.js with reviewer grading',
  phases: [
    { title: 'Fix Bugs', detail: 'Fix each bug in parallel' },
    { title: 'Review Fixes', detail: 'Reviewer grades each fix' },
    { title: 'Synthesize', detail: 'Collect results and summarize' }
  ]
};

const bugs = [
  {
    name: 'divide',
    file: 'calculator.js',
    description: 'divide(a, b) does not handle divide by zero - should return Infinity when b is 0 (and NaN for 0/0)',
    buggyCode: 'function divide(a, b) {\n  return a / b;  // bug: divide by zero handle nahi hota, but assume Infinity chahiye\n}',
    expectedFix: 'function divide(a, b) {\n  if (b === 0) return a === 0 ? NaN : Infinity;\n  return a / b;\n}'
  },
  {
    name: 'subtract',
    file: 'calculator.js',
    description: 'subtract(a, b) has reversed order - returns b - a instead of a - b',
    buggyCode: 'function subtract(a, b) {\n  return b - a;  // bug: order ulta hai\n}',
    expectedFix: 'function subtract(a, b) {\n  return a - b;\n}'
  },
  {
    name: 'average',
    file: 'calculator.js',
    description: 'average(numbers) has off-by-one error - uses <= instead of < in loop',
    buggyCode: 'function average(numbers) {\n  let sum = 0;\n  for (let i = 0; i <= numbers.length; i++) {  // bug: off-by-one\n    sum += numbers[i];\n  }\n  return sum / numbers.length;\n}',
    expectedFix: 'function average(numbers) {\n  let sum = 0;\n  for (let i = 0; i < numbers.length; i++) {\n    sum += numbers[i];\n  }\n  return sum / numbers.length;\n}'
  }
];

phase('Fix Bugs');

const fixResults = await pipeline(
  bugs,
  async (bug) => {
    const result = await agent(
      `Fix the bug in ${bug.file} for the ${bug.name} function.

Bug: ${bug.description}

Current buggy code:
\`\`\`javascript
${bug.buggyCode}
\`\`\`

Expected fix:
\`\`\`javascript
${bug.expectedFix}
\`\`\`

Please:
1. Read the current calculator.js file
2. Apply the fix for the ${bug.name} function
3. Write the corrected file
4. Run a quick test to verify the fix works

Return the fixed file content and whether tests pass.`,
      {
        label: `fix-${bug.name}`,
        phase: 'Fix Bugs'
      }
    );
    return { bug: bug.name, result };
  }
);

phase('Review Fixes');

const reviewResults = await pipeline(
  fixResults.filter(Boolean),
  async (fixResult) => {
    const review = await agent(
      `Review the fix for the ${fixResult.bug} function in calculator.js.

Fix result: ${JSON.stringify(fixResult.result, null, 2)}

Please verify:
1. Does the fix correctly address the bug?
2. Is the code clean and follows best practices?
3. Are there any edge cases not handled (e.g., 0/0 for divide)?
4. Does the fix break any existing functionality?

Return a JSON object with:
- bug: "${fixResult.bug}"
- grade: "PASS" or "FAIL"
- feedback: "brief explanation"
- issues: [] (any issues found)`,
      {
        label: `review-${fixResult.bug}`,
        phase: 'Review Fixes'
      }
    );
    return { bug: fixResult.bug, review };
  }
);

phase('Synthesize');

const summary = {
  fixes: fixResults.filter(Boolean).map(fr => fr.bug),
  reviews: reviewResults.filter(Boolean).map(rr => rr.review),
  allPassed: reviewResults.filter(Boolean).every(rr => rr.review?.grade === 'PASS')
};

log(`Fix Summary: ${JSON.stringify(summary, null, 2)}`);
return summary;