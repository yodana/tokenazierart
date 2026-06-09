import { network } from "../code/node_modules/hardhat/dist/src/index.js";

const CONTRACT_ADDRESS = "0x8965b261d75dbeeebe4d581737dbaa5def6f7037";
const TOKEN_URI = "ipfs://bafkreif3cmt4kgrbkkptjpssvbrgidgb77tjjlqandy4dwmyr4dm4faj5q";

async function main() {
  const { viem, networkName } = await network.create();

  const [deployer] = await viem.getWalletClients();
  const deployerAddress = deployer.account.address;

  console.log("Wallet :", deployerAddress);

  const contract = await viem.getContractAt("Yodana42", CONTRACT_ADDRESS);

  // Mint avec l'URI IPFS
  const mintTx = await contract.write.mintNFT([
    deployerAddress,
    TOKEN_URI,
  ]);
  console.log("Tx hash :", mintTx);

  // Balance
  const balance = await contract.read.balanceOf([deployerAddress]);
  console.log("Balance :", balance.toString(), "NFTs");
}

main()