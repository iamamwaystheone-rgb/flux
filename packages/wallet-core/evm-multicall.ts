import { ethers } from 'ethers';
const ERC20_ABI = ['function balanceOf(address) view returns (uint256)','function decimals() view returns (uint8)','function symbol() view returns (string)'];
export async function fetchBalances({ rpcUrl, owner, tokens }:{ rpcUrl: string; owner: string; tokens: string[] }) {
  const provider = new ethers.JsonRpcProvider(rpcUrl);
  const results: any[] = [];
  for (const t of tokens) {
    const c = new ethers.Contract(t, ERC20_ABI, provider);
    const [bal, decimals, symbol] = await Promise.all([c.balanceOf(owner), c.decimals(), c.symbol()]);
    results.push({ token: t, symbol, balance: bal, decimals });
  }
  return results;
}
