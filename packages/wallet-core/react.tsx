import React, { createContext, useContext, useState } from 'react';
type Chain = 'bitcoin' | 'ethereum' | 'solana';
const Ctx = createContext<any>(null);
export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [chain, setChain] = useState<Chain>('bitcoin');
  const [account, setAccount] = useState<any>(null);
  return <Ctx.Provider value={{ chain, setChain, account, setAccount }}>{children}</Ctx.Provider>;
}
export function useWallet() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('WalletProvider missing');
  return ctx;
}
