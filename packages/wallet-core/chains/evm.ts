import { ethers } from 'ethers';
export async function sendEthDirect({ rpcUrl, privateKey, to, amountEth, speed }:{
  rpcUrl: string; privateKey: string; to: string; amountEth: string; speed: 'eco'|'normal'|'fast';
}) {
  const provider = new ethers.JsonRpcProvider(rpcUrl);
  const wallet = new ethers.Wallet(privateKey, provider);
  const feeData = await provider.getFeeData();
  const bump = speed === 'fast' ? 1.3 : speed === 'normal' ? 1.0 : 0.7;
  const tx = await wallet.sendTransaction({
    to, value: ethers.parseEther(amountEth),
    maxFeePerGas: feeData.maxFeePerGas ? feeData.maxFeePerGas * bump : undefined,
    maxPriorityFeePerGas: feeData.maxPriorityFeePerGas ? feeData.maxPriorityFeePerGas * bump : undefined
  });
  const receipt = await tx.wait();
  return { hash: tx.hash, receipt };
}
