import * as bitcoin from 'bitcoinjs-lib';
import { fetchUtxos, createPsbt, broadcastTx } from './chains/btc';
import { fetchFeeTiers, pickSatPerVb, estimateVbytes, feeFromRate } from './btc-fees';
import { sendEthDirect } from './chains/evm';
import { sendSolDirect } from './chains/sol';

export async function sendTransaction({ chain, account, to, amount, speed }: any) {
  if (chain === 'bitcoin') {
    const { address } = bitcoin.payments.p2wpkh({ pubkey: account.keyPair.publicKey });
    if (!address) return { error: 'BTC address derivation failed' };
    const utxos = await fetchUtxos(address);
    const fees = await fetchFeeTiers();
    const rate = pickSatPerVb(speed, fees);
    const vbytes = estimateVbytes(Math.min(utxos.length, 3), 2);
    const feeSats = feeFromRate(rate, vbytes);
    const psbt = createPsbt({ utxos, toAddress: to, changeAddress: address, amountSats: Math.round(Number(amount) * 1e8), feeSats });
    for (let i = 0; i < psbt.inputCount; i++) psbt.signInput(i, account.keyPair);
    psbt.finalizeAllInputs();
    const txHex = psbt.extractTransaction().toHex();
    const txid = await broadcastTx(txHex);
    return { txid, fee: feeSats };
  }
  if (chain === 'ethereum') {
    return await sendEthDirect({ rpcUrl: account.rpcUrl, privateKey: account.privateKey, to, amountEth: String(amount), speed });
  }
  if (chain === 'solana') {
    return await sendSolDirect({ rpcUrl: account.rpcUrl, privateKey: account.privateKey, to, lamports: Math.round(Number(amount) * 1e9) });
  }
  return { error: 'Unsupported chain' };
}
