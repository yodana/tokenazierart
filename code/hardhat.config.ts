import type { HardhatUserConfig } from "hardhat/types/config";
import hardhatViem from "@nomicfoundation/hardhat-viem";
import hardhatVerify from "@nomicfoundation/hardhat-verify";
import dotenv from "dotenv";
 
dotenv.config({ path: "../.env"});
 
const PRIVATE_KEY = process.env.PRIVATE_KEY as string;
 
const config: HardhatUserConfig = {
  plugins: [hardhatViem, hardhatVerify],
  solidity: "0.8.28",
  networks: {
    sepolia: {
      type: "http",
      url: "https://ethereum-sepolia-rpc.publicnode.com",
      chainId: 11155111,
      accounts: [PRIVATE_KEY],
    },
  },

};
 
export default config;
 