import { configVariable, defineConfig } from "hardhat/config";
import hardhatViem from "@nomicfoundation/hardhat-viem";
import hardhatNetworkHelpers from "@nomicfoundation/hardhat-network-helpers";
import hardhatKeystore from "@nomicfoundation/hardhat-keystore";
import hardhatLedgerPlugin from "@nomicfoundation/hardhat-ledger";

export default defineConfig({
  plugins: [
    hardhatViem,
    hardhatNetworkHelpers,
    hardhatKeystore,
    hardhatLedgerPlugin,
  ],
  networks: {
    sepolia: {
      type: "http",
      chainType: "l1",
      url: configVariable("SEPOLIA_RPC_URL"),
      ledgerAccounts: [
        "0x8626f6940e2eb28930efb4cef49b2d1f2c9c1199",
      ],
    },
  },
});
