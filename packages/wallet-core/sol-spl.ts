import { Connection, Keypair, PublicKey, Transaction } from '@solana/web3.js';
import { getOrCreateAssociatedTokenAccount, createTransferInstruction } from '@solana/spl-token';
export async function splTransfer({ rpcUrl, privateKey, mint, to, amount }:{
  rpcUrl: string; privateKey: Uint8Array; mint: string; to: string; amount: bigint;
}) {
  const connection = new Connection(rpcUrl, 'confirmed');
  const from = Keypair.fromSecretKey(privateKey);
  const mintKey = new PublicKey(mint);
  const toKey = new PublicKey(to);
  const fromAta = await getOrCreateAssociatedTokenAccount(connection, from, mintKey, from.publicKey);
  const toAta = await getOrCreateAssociatedTokenAccount(connection, from, mintKey, toKey);
  const ix = createTransferInstruction(fromAta.address, toAta.address, from.publicKey, amount);
  const tx = new Transaction().add(ix);
  const sig = await connection.sendTransaction(tx, [from], { skipPreflight: false });
  await connection.confirmTransaction(sig, 'confirmed');
  return sig;
}
