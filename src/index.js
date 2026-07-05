/**
 * Dev Assistant — uygulama giriş noktası.
 */

const http = require('http');
const logger = require('./utils/logger');
const { healthHandler } = require('./api/routes/health');

const PORT = process.env.PORT ?? 3000;

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.json = (data) => {
    res.statusCode = res.statusCode ?? 200;
    res.end(JSON.stringify(data));
  };

  if (req.method === 'GET' && req.url === '/health') {
    return healthHandler(req, res);
  }

  res.statusCode = 404;
  res.end(JSON.stringify({ error: 'Bulunamadı' }));
});

server.listen(PORT, () => {
  logger.info(`Dev Assistant çalışıyor → http://localhost:${PORT}`);
});

module.exports = server;
