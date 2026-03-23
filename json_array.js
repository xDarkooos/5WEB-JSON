const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {

  if (req.method === 'POST' && req.url === '/json-array') {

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

      const { numbers } = data;

      // перевірка наявності і типу
      if (!Array.isArray(numbers)) {
        res.writeHead(422, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Invalid input' }));
      }

      // перевірка що всі числа
      const isValid = numbers.every(n => typeof n === 'number');

      if (!isValid) {
        res.writeHead(422, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Invalid input' }));
      }

      const count = numbers.length;

      const sum = numbers.reduce((acc, n) => acc + n, 0);

      const average = count === 0 ? 0 : sum / count;

      const response = {
        count,
        sum,
        average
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