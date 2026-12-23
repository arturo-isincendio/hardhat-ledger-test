# hardhat-ledger-test

This is a minimal example to reproduce an issue in which hardhat-ledger gets stuck and never prompts for confirmation.

Expected behavior: the ledger device asks for confirmation before sending a transaction.

Actual behavior: the process gets stuck at:
```
[hardhat-ledger] Connecting to Ledger...
[hardhat-ledger] Connection successful
[hardhat-ledger] Derivation started
[hardhat-ledger] Derivation progress. Path: m/44'/60'/0'/0/0, account index: 0
```

The issue was posted in this discussion https://github.com/NomicFoundation/hardhat/discussions/8949

## Pre-requisites:

- An RPC provider endpoint
- A Ledger device

## Setup:

1. Install dependencies `npm ci`
2. Set the `SEPOLIA_RPC_URL` variable (`npx hardhat keystore set SEPOLIA_RPC_URL --dev`)
3. Replace the address on the `ledgerAccounts` array in hardhat.config.ts, and the `ledgerAddress` in main.js, with an address from the ledger device

## Running the test:

1. Connect the Ledger device, unlock it, and open the Ethereum app
2. Execute `node main.js`
