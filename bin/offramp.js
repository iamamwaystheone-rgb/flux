const express = require('express');
const bodyParser = require('body-parser');
const { registry, isRecognized, tagFor } = require('./addr_registry.js');

const app = express();
app.use(bodyParser.json());

const MODE = process.env.OFFRAMP_MODE || 'MOCK';

const providers = [
  { name: 'Stripe', live: !!process.env.STRIPE_API_KEY },
  { name: 'CoinbaseCommerce', live: !!process.env.COINBASE_COMMERCE_API_KEY },
  { name: 'MoonPay', live: !!process.env.MOONPAY_API_KEY },
  { name: 'Transak', live: !!process.env.TRANSAK_API_KEY },
  { name: 'Mercuryo', live: !!process.env.MERCURYO_API_KEY }
];

app.get('/offramp/providers', (_req, res) => {
  res.json({ mode: MODE, providers, tags: { primary: 'Primary', alt1: 'MoonPay', alt2: 'CoinbaseCommerce' } });
});

app.post('/offramp/recognize', (req, res) => {
  const { address } = req.body;
  const recognized = isRecognized(address);
  const tag = recognized ? tagFor(address) : null;
  res.json({ address, recognized, tag, primary: registry.primary, secondary: registry.secondary });
});

app.post('/offramp/challenge', (req,res)=>{
  const { address } = req.body;
  if(!isRecognized(address)) return res.status(400).json({ ok:false, error:'UNRECOGNIZED_ADDRESS' });
  const nonce = 'nonce-' + Date.now();
  res.json({ ok:true, nonce, address });
});

app.post('/offramp/verify', (req,res)=>{
  const { address, nonce, signature } = req.body;
  if(!isRecognized(address)) return res.status(400).json({ ok:false, error:'UNRECOGNIZED_ADDRESS' });
  // Demo acceptance (in production, verify signature server-side)
  const trustToken = 'trust-' + Buffer.from(address + ':' + nonce).toString('hex').slice(0,32);
  res.json({ ok:true, trustToken, address });
});

app.post('/offramp/route', async (req, res) => {
  const { address, amount, currency } = req.body;
  if (!isRecognized(address)) return res.status(400).json({ ok:false, error:'UNRECOGNIZED_ADDRESS' });

  const tag = tagFor(address);

  if (MODE === 'MOCK') {
    return res.json({
      ok: true,
      mode: 'MOCK',
      tag,
      quotes: [
        { provider: 'Stripe', rate: 0.99, fee: 1.5, etaMin: 2 },
        { provider: 'MoonPay', rate: 0.985, fee: 1.2, etaMin: 5 },
        { provider: 'CoinbaseCommerce', rate: 0.992, fee: 1.7, etaMin: 3 }
      ],
      next: { action: 'confirm', sessionId: 'demo-' + Date.now(), address, amount, currency }
    });
  }

  const live = providers.find(p => p.live) || null;
  if (!live) return res.status(503).json({ ok:false, error:'NO_LIVE_PROVIDER' });

  return res.json({
    ok: true,
    mode: 'LIVE',
    provider: live.name,
    tag,
    sessionId: 'live-' + Date.now(),
    address, amount, currency
  });
});

app.listen(process.env.OFFRAMP_PORT || 8082, () => {
  console.log(JSON.stringify({ ok:true, mode: MODE }));
});
