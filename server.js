const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3000;
const base = __dirname;

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8'
};

http.createServer((req, res) => {
  const requested = req.url === '/' ? '/index.html' : req.url;
  const filePath = path.join(base, requested);

  if (!filePath.startsWith(base)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }

    res.setHeader('Content-Type', mime[path.extname(filePath)] || 'text/plain; charset=utf-8');
    res.writeHead(200);
    res.end(data);
  });
}).listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
