import http from 'http';
const server = http.createServer((_req, res) => { res.writeHead(200, {'Content-Type':'application/json'}); res.end(JSON.stringify({ ok:true })); });
server.listen(process.env.PORT || 4000, () => console.log('API up'));
