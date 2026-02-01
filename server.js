const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

const gameData = JSON.parse(fs.readFileSync(path.join(__dirname, 'game_data.json'), 'utf8'));

// Replace timestamp placeholders
const processData = (data) => {
  const str = JSON.stringify(data);
  return JSON.parse(str.replace(/\{\{timestamp\}\}/g, Math.floor(Date.now() / 1000).toString()));
};

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = req.url.split('?')[0];

  if (url === '/' || url === '/api') {
    res.writeHead(200);
    res.end(JSON.stringify(processData(gameData)));
  } else if (url === '/api/config') {
    res.writeHead(200);
    res.end(JSON.stringify(processData(gameData.game_data.config)));
  } else if (url === '/api/user') {
    res.writeHead(200);
    res.end(JSON.stringify(processData(gameData.game_data.user)));
  } else if (url === '/api/login') {
    res.writeHead(200);
    res.end(JSON.stringify(processData(gameData.login_data)));
  } else if (url === '/health') {
    res.writeHead(200);
    res.end(JSON.stringify({ status: 'ok', timestamp: Date.now() }));
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Not found' }));
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`DragonLand API Server running on port ${PORT}`);
  console.log(`Endpoints: /, /api, /api/config, /api/user, /api/login, /health`);
});
