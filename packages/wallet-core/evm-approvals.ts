import { ethers } from 'ethers';
const ERC20_ABI = [
  'function allowance(address owner, address spender) view returns (uint256)',
  'function decimals() view returns (uint8)',
  'function symbol() view returns (string)'
];
export async function listApprovals({ rpcUrl, owner, tokens, spenders }:{
  rpcUrl: string; owner: string; tokens: string[]; spenders: string[];
}) {
  const provider = new ethers.JsonRpcProvider(rpcUrl);
  const results: any[] = [];
  for (const token of tokens) {
    const c = new ethers.Contract(token, ERC20_ABI, provider);
    const [decimals, symbol] = await Promise.all([c.decimals(), c.symbol()]);
    for (const spender of spenders) {
      const allowance = await c.allowance(owner, spender);
      if (allowance > 0n) results.push({ token, symbol, spender, allowance, decimals });
    }
  }
  return results;
}
