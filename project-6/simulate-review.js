const fs = require('fs');

function reviewCode(filePath) {
  console.log(`\n--- Reviewing ${filePath} ---\n`);
  const code = fs.readFileSync(filePath, 'utf8');
  const issues = [];

  if (code.includes('i <= numbers.length')) {
    issues.push({
      severity: 'FAIL',
      line: 'calculateAverage',
      message: 'Off-by-one error: `i <= numbers.length` should be `i < numbers.length`. This accesses an out-of-bounds index, producing NaN.'
    });
  }

  if (issues.length === 0) {
    console.log('✅ PASS — no issues found.');
  } else {
    console.log(`❌ FAIL — ${issues.length} issue(s) found:\n`);
    issues.forEach(issue => {
      console.log(`  [${issue.severity}] ${issue.line}: ${issue.message}`);
    });
  }
  return issues;
}

reviewCode('./src/utils.js');