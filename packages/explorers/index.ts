export function isBitcoinBech32(addr: string) { return /^bc1[ac-hj-np-z02-9]{25,}$/i.test(addr); }
export function isEthChecksum(addr: string) { return /^0x[a-fA-F0-9]{40}$/.test(addr); }
export function isSolBase58(addr: string) { return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(addr); }
export function verifyAddress(addr: string, chain: 'bitcoin'|'ethereum'|'solana') {
  if (chain === 'bitcoin' && !isBitcoinBech32(addr)) return { ok: false, error: 'Invalid BTC bech32' };
  if (chain === 'ethereum' && !isEthChecksum(addr)) return { ok: false, error: 'Invalid ETH address' };
  if (chain === 'solana' && !isSolBase58(addr)) return { ok: false, error: 'Invalid SOL address' };
  return { ok: true };
}
export function explorerLinksFor({ chain, address, txid }: { chain: string; address?: string; txid?: string }) {
  const links: string[] = [];
  if (chain === 'bitcoin') { if (address) links.push(`https://mempool.space/address/${address}`); if (txid) links.push(`https://mempool.space/tx/${txid}`); }
  if (chain === 'ethereum') { if (address) links.push(`https://etherscan.io/address/${address}`); if (txid) links.push(`https://etherscan.io/tx/${txid}`); }
  if (chain === 'solana') { if (address) links.push(`https://solscan.io/account/${address}`); if (txid) links.push(`https://solscan.io/tx/${txid}`); }
  return links;
}
