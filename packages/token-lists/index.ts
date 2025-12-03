export type Token = { chainId: number; address: string; symbol: string; name: string; decimals: number; logoURI?: string };
export async function fetchTokenList(url: string): Promise<Token[]> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Token list failed: ${res.status}`);
  const data = await res.json();
  return data.tokens as Token[];
}
export function mergeTokenLists(lists: Token[][]): Token[] {
  const m = new Map<string, Token>();
  for (const list of lists) for (const t of list) {
    const key = `${t.chainId}:${t.address.toLowerCase()}`;
    if (!m.has(key)) m.set(key, t);
  }
  return [...m.values()];
}
