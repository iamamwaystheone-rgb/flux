# FluxSafe Wallet

FluxSafe is a cross-chain crypto wallet for Bitcoin, Ethereum/EVM, and Solana that sponsors your gas, verifies transactions across multiple explorers, and makes on/off-ramping simple.

## Quick start
1. docker compose -f infra/docker/docker-compose.yml up -d
2. npm install
3. npm --workspace @wallet/api run dev
4. npm --workspace @wallet/relayer run dev
5. npm --workspace @wallet/fee-payer-sol run dev
6. npm --workspace @wallet/market-data run dev
7. npm --workspace @wallet/mobile run dev

## Packaging
- git archive --format=zip --output wallet.zip HEAD
- zip -r wallet.zip . -x "node_modules/*" ".git/*" "dist/*" "build/*" "apps/*/node_modules/*" "services/*/node_modules/*" "packages/*/node_modules/*"
