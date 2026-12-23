import hre from "hardhat";
import { stringToHex } from "viem";

const { viem } = await hre.network.create("sepolia");

const ledgerAddress = "0x8626f6940e2eb28930efb4cef49b2d1f2c9c1199"; // Your ledger address

const [senderClient] = await viem.getWalletClients();
console.debug("account", senderClient.account);

const hexMsg = stringToHex("Hello world");
console.debug("hexMsg", hexMsg);

const signature = await senderClient.request({
  method: "eth_sign",
  params: [ledgerAddress, hexMsg],
});
console.debug("signature", signature);
