const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {

  if (req.method === 'POST' && req.url === '/json-calc') {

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

      const { a, b, operation } = data;

      // перевірка наявності (422)
      if (typeof a !== 'number' || typeof b !== 'number' || !operation) {
        res.writeHead(422, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Invalid input' }));
      }

      let result;

      switch (operation) {
        case 'add':
          result = a + b;
          break;
        case 'subtract':
          result = a - b;
          break;
        case 'multiply':
          result = a * b;
          break;
        case 'divide':
          if (b === 0) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ error: 'Division by zero' }));
          }
          result = a / b;
          break;
        default:
          res.writeHead(400, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ error: 'Invalid operation' }));
      }

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ result }));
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