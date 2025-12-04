const http = require('http');
const staticServer = require('./staticFileServer');
const apiRouter = require('./apiRouter');

const server = http.createServer((req, res) => {
  if (req.url.startsWith('/api/')) {
    return apiRouter(req, res);
  }

  staticServer(req, res);
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
