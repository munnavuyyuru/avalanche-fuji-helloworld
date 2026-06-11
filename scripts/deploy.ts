import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();

  const HelloWorld = await ethers.getContractFactory("HelloWorld");

  const hello = await HelloWorld.deploy();

  await hello.waitForDeployment();

  console.log("Contract:", await hello.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
