const fs = require('fs');
const http = require('http');
const path = require('path');

const port = Number(process.argv[2] || 8095);
const root = path.resolve(process.argv[3] || 'dist');

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

function safePath(urlPath) {
  const normalized = path.normalize(urlPath).replace(/^(\.\.[\\/])+/, '');
  return path.join(root, normalized);
}

function existingCandidate(requestPath) {
  const candidates = [];
  const decoded = decodeURIComponent(requestPath.split('?')[0]);
  const sanitized = decoded === '/' ? '/index.html' : decoded;

  candidates.push(safePath(sanitized));

  if (!path.extname(sanitized)) {
    candidates.push(safePath(`${sanitized}.html`));
    candidates.push(safePath(path.join(sanitized, 'index.html')));
  }

  candidates.push(path.join(root, 'index.html'));

  return candidates.find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
}

const server = http.createServer((request, response) => {
  const filePath = existingCandidate(request.url || '/');

  if (!filePath) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = contentTypes[ext] || 'application/octet-stream';

  response.writeHead(200, { 'Content-Type': contentType });
  fs.createReadStream(filePath).pipe(response);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`VoltFlow Reserve preview running at http://127.0.0.1:${port}`);
});
