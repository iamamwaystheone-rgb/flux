const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

let personality = { name: 'FluxAdmin', tone: 'direct', preferences: { feeProfile:'normal' } };

app.get('/admin/personality', (_req,res)=> res.json({ ok:true, personality }));
app.post('/admin/personality', (req,res)=>{
  personality = { ...personality, ...req.body };
  res.json({ ok:true, personality });
});

app.post('/admin/voice/cmd', (req,res)=>{
  const { text } = req.body;
  if(!text) return res.status(400).json({ ok:false, error:'NO_TEXT' });
  // Demo parse result
  res.json({ ok:true, parsed:{ intent:'route', params:{ profile: personality.preferences.feeProfile } }, reply:`Acknowledged: ${text}` });
});

app.post('/admin/ops/diff', (req,res)=>{
  const { module='api', change='increase fee tip' } = req.body;
  // Demo diff output; in production, generate real patches and tests
  const diff = `--- a/${module}.js\n+++ b/${module}.js\n@@\n- const tip = 1.10;\n+ const tip = 1.15;`;
  res.json({ ok:true, diff, tests:['unit-fee-profile','integration-tx-build'] });
});

app.listen(process.env.ADMIN_PORT || 8084, () => {
  console.log(JSON.stringify({ ok:true, admin:'ready' }));
});
