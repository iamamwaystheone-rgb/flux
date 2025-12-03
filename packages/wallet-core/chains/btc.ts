import * as bitcoin from 'bitcoinjs-lib';
import * as ecc from 'tiny-secp256k1';
import fetch from 'node-fetch';
bitcoin.initEccLib(ecc);
const NETWORK = bitcoin.networks.bitcoin;

type Utxo = { txid: string; vout: number; value: number; scriptPubKeyHex: string };
export async function fetchUtxos(address: string, esploraBase = 'https://blockstream.info/api') {
  const res = await fetch(`${esploraBase}/address/${address}/utxo`);
  if (!res.ok) throw new Error(`UTXO fetch failed: ${res.status}`);
  const data = await res.json();
  return (data as any[]).map((u) => ({ txid: u.txid, vout: u.vout, value: u.value, scriptPubKeyHex: u.scriptpubkey })) as Utxo[];
}
export function createPsbt({ utxos, toAddress, changeAddress, amountSats, feeSats }:{
  utxos: Utxo[]; toAddress: string; changeAddress: string; amountSats: number; feeSats: number;
}) {
  const psbt = new bitcoin.Psbt({ network: NETWORK });
  let totalIn = 0;
  for (const u of utxos) {
    psbt.addInput({ hash: u.txid, index: u.vout, witnessUtxo: { script: Buffer.from(u.scriptPubKeyHex, 'hex'), value: u.value } });
    totalIn += u.value;
    if (totalIn >= amountSats + feeSats) break;
  }
  if (totalIn < amountSats + feeSats) throw new Error('Insufficient funds');
  psbt.addOutput({ address: toAddress, value: amountSats });
  const change = totalIn - amountSats - feeSats;
  if (change > 0) psbt.addOutput({ address: changeAddress, value: change });
  return psbt;
}
export async function broadcastTx(rawHex: string, esploraBase = 'https://blockstream.info/api') {
  const res = await fetch(`${esploraBase}/tx`, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: rawHex });
  if (!res.ok) throw new Error(`Broadcast failed: ${res.status} ${await res.text()}`);
  return res.text();
}
