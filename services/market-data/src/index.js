import express from 'express'; import fetch from 'node-fetch';
const app = express();
async function price(symbol){ try{ const r=await fetch(`https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`); if(!r.ok) return null; const j=await r.json(); return Number(j.price); }catch{ return null; } }
app.get('/prices', async (_req,res)=>{ res.json({ BTC: await price('BTCUSDT'), ETH: await price('ETHUSDT'), SOL: await price('SOLUSDT'), CAD: 1.0 }); });
app.listen(process.env.PORT || 4300, () => console.log('Market data up'));
