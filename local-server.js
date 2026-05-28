const http = require('http');
const fs = require('fs');
const path = require('path');
const axios = require('axios');

require('dotenv').config();

const server = http.createServer(async (req, res) => {
  // Handle API requests
  if (req.url === '/api/chat' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
      try {
        const { messages, model = 'llama-3.3-70b-versatile', max_tokens = 1000 } = JSON.parse(body);

        const response = await axios.post('https://api.groq.com/openai/v1/chat/completions', {
          model,
          max_tokens,
          messages
        }, {
          headers: {
            'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
            'Content-Type': 'application/json'
          }
        });

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(response.data));
      } catch (error) {
        console.error('API Error:', error.message);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: error.message }));
      }
    });
    return;
  }

  // Serve static files
  let filePath = '.' + req.url;
  if (filePath === './') filePath = './index.html';

  const extname = path.extname(filePath).toLowerCase();
  const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json'
  };

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }
    res.writeHead(200, { 'Content-Type': mimeTypes[extname] || 'text/plain' });
    res.end(data);
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║     🏥 HealthBot Server Running 🏥     ║
╚════════════════════════════════════════╝

📍 Local: http://localhost:${PORT}

✨ Features:
  ✅ Frontend served from localhost
  ✅ Backend API proxy (/api/chat)
  ✅ Groq API key hidden in .env file

💡 Make sure:
  1. .env file has GROQ_API_KEY
  2. npm dependencies installed
  3. Don't commit .env to git

Press CTRL+C to stop the server
════════════════════════════════════════
  `);
});
