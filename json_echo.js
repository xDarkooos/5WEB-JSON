const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {

  if (req.method === 'POST' && req.url === '/json-echo') {

    let body = '';

    // збираємо дані
    req.on('data', chunk => {
      body += chunk;
    });

    req.on('end', () => {

      // якщо пусте тіло
      if (!body) {
        res.writeHead(400, { 'Content-Type': 'text/plain' });
        return res.end('Invalid JSON');
      }

      try {
        const parsed = JSON.parse(body);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(parsed));

      } catch (error) {
        res.writeHead(400, { 'Content-Type': 'text/plain' });
        res.end('Invalid JSON');
      }

    });

    return;
  }

  // всі інші маршрути
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: "Not found" }));

});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});