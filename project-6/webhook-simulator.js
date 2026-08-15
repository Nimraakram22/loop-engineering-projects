const http = require('http');
const { execSync } = require('child_process');

const server = http.createServer((req, res) => {
  let body = '';
  req.on('data', chunk => body += chunk);
  req.on('end', () => {
    try {
      const event = JSON.parse(body);
      console.log(`\n🔔 Webhook received: ${event.action} on PR #${event.number}`);

      if (event.action === 'opened' || event.action === 'synchronize') {
        console.log('   Triggering automated review...\n');
        execSync('node simulate-review.js', { stdio: 'inherit' });
      }
    } catch (e) {
      console.log('Invalid event payload:', e.message);
    }
    res.writeHead(200);
    res.end('ok');
  });
});

server.listen(3000, () => {
  console.log('🚪 Webhook server listening on port 3000 — waiting for PR events...');
}); 