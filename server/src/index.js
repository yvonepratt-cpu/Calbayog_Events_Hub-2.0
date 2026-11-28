// Dependency-free Node HTTP API, separate from the Expo application.
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const file = path.join(__dirname, '../data/events.json');
const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');
  const send = (status, body) => { res.writeHead(status); res.end(JSON.stringify(body)); };
  try {
    const url = new URL(req.url, 'http://localhost');
    if (req.method !== 'GET') return send(405, {error:'Method not allowed'});
    if (url.pathname === '/health') return send(200, {status:'ok'});
    const events = JSON.parse(await fs.readFile(file, 'utf8'));
    if (url.pathname === '/events') return send(200, events);
    if (url.pathname.startsWith('/events/')) {
      const event = events.find(e => e.id === url.pathname.split('/')[2]);
      return send(event ? 200 : 404, event || {error:'Event not found'});
    }
    return send(404, {error:'Not found'});
  } catch (error) { return send(500, {error:'Could not read event catalog'}); }
});
server.listen(process.env.PORT || 4000, '0.0.0.0', () => console.log('Events API listening on port ' + server.address().port));
