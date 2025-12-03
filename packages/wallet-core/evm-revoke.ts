import { ethers } from 'ethers';
const ERC20_ABI = ['function approve(address spender, uint256 amount) returns (bool)'];
export async function revokeApproval({ rpcUrl, token, privateKey, spender }:{
  rpcUrl: string; token: string; privateKey: string; spender: string;
}) {
  const provider = new ethers.JsonRpcProvider(rpcUrl);
  const w = new ethers.Wallet(privateKey, provider);
  const c = new ethers.Contract(token, ERC20_ABI, w);
  const tx = await c.approve(spender, 0);
  return await tx.wait();
}
