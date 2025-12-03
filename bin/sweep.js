const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Demo fee profiles
const profiles = {
  normal: { tip: 1.10, maxMultiplier: 1.5 },
  urgent: { tip: 1.25, maxMultiplier: 2.0 },
  conservative: { tip: 1.05, maxMultiplier: 1.3 }
};

app.get('/fees/estimate', (req,res)=>{
  const { chain = 'ethereum', profile = 'normal' } = req.query;
  const baseGasUSD = chain==='base' ? 0.02 : 0.35; // demo constants
  const p = profiles[profile] || profiles.normal;
  const estimate = baseGasUSD * p.tip;
  res.json({ ok:true, chain, profile, estimateUSD: Number(estimate.toFixed(4)) });
});

app.post('/assets/list', (req,res)=>{
  const { address, chain='base' } = req.body;
  if(!address) return res.status(400).json({ ok:false, error:'NO_ADDRESS' });
  // Demo: returns top tokens we know; in production, query explorer APIs
  const assets = chain==='base'
    ? [
        { symbol:'ETH', kind:'native', valueUSD: 390331.94 },
        { symbol:'AWE', contract:'0x1b4617734c43f6159f3a70b7e06d883647512778', valueUSD: 277217.38 },
        { symbol:'TOWNS', contract:'0x00000000a22c618fd6b4d7e9a335c4b96b189a38', valueUSD: 166150.68 },
        { symbol:'RECALL', contract:'0x1f16e03c1a5908818f47f6ee7bb16690b40d0671', valueUSD: 119051.24 },
        { symbol:'AGT', contract:'0x06fb9e5c97bb588d9d54fb8b19de46a7070af87e', valueUSD: 68089.91 }
      ]
    : [{ symbol:'USDC', contract:'0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48', valueUSD: 7776.60 }];
  res.json({ ok:true, address, chain, assets });
});

app.post('/tx/build', (req,res)=>{
  const { address, to, amountUSD, chain='base', kind='send', profile='normal' } = req.body;
  if(!address || !to || !amountUSD) return res.status(400).json({ ok:false, error:'MISSING_FIELDS' });
  const feeEstUSD = chain==='base' ? 0.02 : 0.35;
  const tip = profiles[profile]?.tip || profiles.normal.tip;
  const totalUSD = amountUSD + (feeEstUSD * tip);
  res.json({ ok:true, chain, kind, address, to, amountUSD, feeUSD: Number((feeEstUSD*tip).toFixed(4)), totalUSD: Number(totalUSD.toFixed(4)), txStub: 'stub-'+Date.now() });
});

app.post('/tx/submit', (req,res)=>{
  const { txStub } = req.body;
  if(!txStub) return res.status(400).json({ ok:false, error:'NO_TX' });
  // Demo submission: instant acceptance
  res.json({ ok:true, txStub, status:'submitted', etaSec: 6 });
});

app.post('/sweep', (req,res)=>{
  const { address, chain='base', profile='normal' } = req.body;
  if(!address) return res.status(400).json({ ok:false, error:'NO_ADDRESS' });
  // Demo sweeping: gather assets and build a batch transfer to vault
  res.json({
    ok:true,
    address, chain, profile,
    actions: [
      { type:'transfer', symbol:'ETH', to:'vault', amountUSD: 10000.00 },
      { type:'transfer', symbol:'AWE', to:'vault', amountUSD: 5000.00 }
    ],
    batchId: 'sweep-'+Date.now()
  });
});

app.listen(process.env.SWEEP_PORT || 8085, () => {
  console.log(JSON.stringify({ ok:true, sweep:'ready' }));
});
