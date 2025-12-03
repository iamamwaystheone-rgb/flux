import express from 'express';
const app = express(); app.use(express.json());
app.post('/relay', async (req, res) => { res.json({ ok: true, txHash: '0xmock' }); });
app.listen(process.env.PORT || 4100, () => console.log('Relayer up'));
