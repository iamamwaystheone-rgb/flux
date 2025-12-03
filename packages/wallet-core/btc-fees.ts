import fetch from 'node-fetch';
type FeeTiers = { fastestFee: number; halfHourFee: number; hourFee: number };
export async function fetchFeeTiers(base = 'https://mempool.space/api/v1/fees/recommended'): Promise<FeeTiers> {
  const res = await fetch(base);
  if (!res.ok) throw new Error(`Fee fetch failed: ${res.status}`);
  const j = await res.json();
  return { fastestFee: j.fastestFee, halfHourFee: j.halfHourFee, hourFee: j.hourFee };
}
export function pickSatPerVb(speed: 'eco' | 'normal' | 'fast', fees: FeeTiers) {
  if (speed === 'fast') return fees.fastestFee;
  if (speed === 'normal') return fees.halfHourFee;
  return Math.max(1, Math.floor(fees.hourFee * 0.8));
}
export function estimateVbytes(inputs: number, outputs: number) { return inputs * 68 + outputs * 31 + 10; }
export function feeFromRate(satPerVb: number, vbytes: number) { return Math.ceil(satPerVb * vbytes); }
