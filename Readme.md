# NFT Tutoriel

## Deploy

Avant toute chose on doit deployer son contrat NFT sur la blockchain Sepolia.
Pour cela ->
npx hardhat --init pour installer hardhat au projet
npx hardhat build
npx hardhat run ../deployement/deploy.mts --show-no-trace

L'addresse du contrat: 0x8965b261d75dbeeebe4d581737dbaa5def6f7037
NFT network -> https://eth-sepolia.blockscout.com/address/0x8965b261d75dbeeebe4d581737dbaa5def6f7037

## Meta donnee du NFT

Pour eviter de donne run lien en dur ver sle nft il faut le transformer en IPFS Pour cela on doit utiliser Pinata.
On upload l'image sur le site
https://app.pinata.cloud/ipfs/files
on prends le cid et on le copie dans un json file

'''

{
  "name": "Yodana42 NFT",
  "description": "NFT collection by Yodana42",
  "image": "ipfs://bafybeidozjelgx2wx5i2fvxhk6paclcfxpbnodu2dearjlcjg6llpt4qwe",
  "attributes": [
    {
      "trait_type": "Artist",
      "value": "yodana"
    },
    {
      "trait_type": "Title",
      "value": "Yodana42 NFT"
    }
  ]
}
'''
Ensuite on prends ce fichier json et on le transforme en CID comme precedemment. C'est ce cid qu'on mettra dans le mint.ts


## Mint

On met le hashage IFPS dans le script et ensuite on utilise le mint du contrat pour mettre le nft sur la blockchain avec cette commande.

> npx hardhat run ../mint/mint.ts --network sepolia

On devrait avoir ensuite avoir une adresse de la transaction!

# Voir son NFT sur son wallet

Suffit d'import NFT avec le reseau Sepolia puis mettre son adresse de contrat puis l'id du token

# Tutoriel suivis

https://docs.hedera.com/evm/tutorials/advanced/erc721-hardhat/part1-mint-burn
https://ethereum.org/developers/tutorials/how-to-write-and-deploy-an-nft/
