const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {

  if (req.method === 'POST' && req.url === '/json-nested') {

    let body = '';

    req.on('data', chunk => {
      body += chunk;
    });

    req.on('end', () => {

      let data;

      // перевірка JSON
      try {
        data = JSON.parse(body);
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }

      const user = data.user;

      // перевірки (422)
      if (!user || typeof user.name !== 'string' || !Array.isArray(user.roles)) {
        res.writeHead(422, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Invalid input' }));
      }

      const response = {
        name: user.name,
        roleCount: user.roles.length,
        isAdmin: user.roles.includes('admin')
      };

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(response));
    });

    return;
  }

  // інші маршрути
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));

});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});