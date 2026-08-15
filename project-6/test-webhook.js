const http = require('http');

const payload = JSON.stringify({
  action: 'opened',
  number: 1,
  pull_request: { title: 'Fix bugs' }
});

const req = http.request({
  hostname: 'localhost',
  port: 3000,
  path: '/webhook',
  method: 'POST',
  headers: { 'Content-Type': 'application/json' }
}, (res) => {
  console.log(`Response: ${res.statusCode}`);
});

req.write(payload);
req.end();