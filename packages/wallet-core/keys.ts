import * as bip39 from 'bip39';
import { BIP32Factory } from 'bip32';
import * as ecc from 'tiny-secp256k1';
const bip32 = BIP32Factory(ecc);

export async function generateSeed(words: 12 | 24 = 24) {
  const mnemonic = bip39.generateMnemonic(words === 24 ? 256 : 128);
  const seed = await bip39.mnemonicToSeed(mnemonic);
  return { mnemonic, seed };
}
export function deriveBtc(seed: Buffer, account = 0) {
  const root = bip32.fromSeed(seed);
  return root.derivePath(`m/84'/0'/${account}'`);
}
export function deriveEth(seed: Buffer, index = 0) {
  const root = bip32.fromSeed(seed);
  return root.derivePath(`m/44'/60'/0'/0/${index}`);
}
export function deriveSol(seed: Buffer, _index = 0) {
  return { seed };
}
