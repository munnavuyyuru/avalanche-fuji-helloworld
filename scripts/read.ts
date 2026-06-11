import { network } from "hardhat";

const CONTRACT_ADDRESS = "0xa8Ee35b0c9202042554DAfE2fa61bdaAE1551EF5";

async function main() {
  const { ethers } = await network.connect();

  const hello = await ethers.getContractAt("HelloWorld", CONTRACT_ADDRESS);

  const message = await hello.message();

  console.log("Message:", message);
}

main().catch(console.error);
