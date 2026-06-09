import { network } from "../code/node_modules/hardhat/dist/src/index.js";

async function main() {
  const { viem, networkName } = await network.create();
  const [deployer] = await viem.getWalletClients();
  const deployerAddress = deployer.account.address;
  const client = await viem.getPublicClient();
 
  console.log(`Déploiement de Yodana42 NFT sur le réseau ${networkName}...`);
 
  const token = await viem.deployContract("Yodana42", [deployerAddress]);
 
  console.log("NFT déployé avec succès !");
  console.log("Mon adresse du NFT :", token.address);
}
 
main();
 
