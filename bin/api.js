const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');

const app = express();
app.use(bodyParser.json());

const STATUS_FILE = process.env.STATUS_FILE;
const SIGNER_SOCKET = process.env.SIGNER_SOCKET;
const TOKENS_JSON = process.env.TOKENS_JSON;

app.get('/status', (_req,res)=>{
  try {
    const j = JSON.parse(fs.readFileSync(STATUS_FILE,'utf8'));
    res.json(j);
  } catch(e) {
    res.json({ phase:'UNKNOWN', details:'' });
  }
});

app.post('/sign', (req,res)=>{
  const { payloadHex } = req.body;
  if (!payloadHex) return res.status(400).json({ ok:false, error:'NO_PAYLOAD' });

  const net = require('net');
  const c = net.createConnection(SIGNER_SOCKET, ()=> {
    c.write(JSON.stringify({cmd:'SIGN', payload: payloadHex}));
  });
  c.on('data', d => {
    try { res.json(JSON.parse(d.toString())); }
    catch(e) { res.status(500).json({ ok:false, error:e.message }); }
    c.end();
  });
});

app.post('/derive-address', (_req,res)=>{
  const net = require('net');
  const c = net.createConnection(SIGNER_SOCKET, ()=> {
    c.write(JSON.stringify({cmd:'DERIVE_ADDR'}));
  });
  c.on('data', d => {
    try { res.json(JSON.parse(d.toString())); }
    catch(e) { res.status(500).json({ ok:false, error:e.message }); }
    c.end();
  });
});

app.get('/tokens', (_req,res)=>{
  try {
    const j = JSON.parse(fs.readFileSync(TOKENS_JSON,'utf8'));
    res.json(j);
  } catch(e) {
    res.status(500).json({ ok:false, error:'TOKENS_JSON_NOT_FOUND' });
  }
});

app.listen(process.env.API_PORT || 8081, () => {
  console.log(JSON.stringify({ ok:true, api:'ready' }));
});
