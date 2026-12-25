const http = require('http');

http.createServer((req, res) => {
  res.end('Hello from Munesh Kumar!');
}).listen(3000);
