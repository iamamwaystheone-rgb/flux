import express from 'express';
const app = express(); app.use(express.json());
app.post('/sponsor', async (req, res) => { res.json({ ok: true, txSig: 'mock-sig' }); });
app.listen(process.env.PORT || 4200, () => console.log('SOL fee-payer up'));
