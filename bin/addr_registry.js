const fs = require('fs');

const primary = process.env.PRIMARY_ACCOUNT;
const secondary = process.env.SECONDARY_ACCOUNT;
const walletsPath = process.env.WALLETS_JSON;

function isHexAddr(a){ return /^0x[0-9a-fA-F]{40}$/.test(a||''); }
function normalize(w){
  return {
    chain: (w.chain||'').toLowerCase(),
    address: (w.address||'').toLowerCase(),
    name: w.name||'',
    valid: isHexAddr(w.address||'') || w.address.startsWith('bc1') || /^[13]/.test(w.address||'')
  };
}

const raw = JSON.parse(fs.readFileSync(walletsPath,'utf8'));
const normalized = (raw.wallets||[]).map(normalize);
const byChain = {};
for(const w of normalized){
  if(!w.valid) continue;
  byChain[w.chain] = byChain[w.chain] || [];
  if(!byChain[w.chain].includes(w.address)) byChain[w.chain].push(w.address);
}

function isRecognized(addr){
  if(!addr) return false;
  const a = addr.toLowerCase();
  if (primary && a===primary.toLowerCase()) return true;
  if (secondary && a===secondary.toLowerCase()) return true;
  for(const c in byChain){ if(byChain[c].includes(a)) return true; }
  return false;
}

function tagFor(addr){
  const a = (addr||'').toLowerCase();
  if (primary && a===primary.toLowerCase()) return 'Primary';
  if (secondary && a===secondary.toLowerCase()) return 'Secondary';
  return 'Generic';
}

module.exports = { registry: { primary, secondary, byChain }, isRecognized, tagFor };
