import { Connection, Keypair, PublicKey, SystemProgram, Transaction } from '@solana/web3.js';
export async function sendSolDirect({ rpcUrl, privateKey, to, lamports }:{
  rpcUrl: string; privateKey: Uint8Array; to: string; lamports: number;
}) {
  const connection = new Connection(rpcUrl, 'confirmed');
  const from = Keypair.fromSecretKey(privateKey);
  const toPub = new PublicKey(to);
  const tx = new Transaction().add(SystemProgram.transfer({ fromPubkey: from.publicKey, toPubkey: toPub, lamports }));
  const sig = await connection.sendTransaction(tx, [from], { skipPreflight: false });
  const conf = await connection.confirmTransaction(sig, 'confirmed');
  return { signature: sig, confirmation: conf };
}
