# Avalanche Smart Contract Lab

A minimal smart contract project built with Solidity, Hardhat, TypeScript, and Ethers.js on the Avalanche Fuji Testnet.


## What This Project Covers

* Smart contract development with Solidity
* Contract compilation using Hardhat
* Deployment to Avalanche Fuji Testnet
* Reading on-chain data
* Updating contract state through transactions
* Interactive contract access through the Hardhat console

---

## Contract

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract HelloWorld {

    string public message = "Hello Avalanche";

    function setMessage(string memory _message) public {
        message = _message;
    }
}
```

The contract stores a message on-chain and allows it to be updated through transactions.

---

## Stack

| Tool           | Purpose                    |
| -------------- | -------------------------- |
| Solidity       | Smart contract development |
| Hardhat        | Development environment    |
| TypeScript     | Scripts and tooling        |
| Ethers.js      | Blockchain interaction     |
| Avalanche Fuji | Test network               |

---

## Getting Started

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PRIVATE_KEY=YOUR_PRIVATE_KEY
```

---

## Compile

```bash
npx hardhat compile
```

---

## Deploy

Deploy the contract to Fuji Testnet:

```bash
npx hardhat run scripts/deploy.ts --network fuji
```

Example output:

```text
Contract: 0xa8Ee35b0c9202042554DAfE2fa61bdaAE1551EF5
```

---

## Read Contract State

```bash
npx hardhat run scripts/read.ts --network fuji
```

Example:

```ts
const message = await contract.message();
console.log(message);
```

Output:

```text
Hello Avalanche
```

---

## Update Contract State

```bash
npx hardhat run scripts/update.ts --network fuji
```

Example:

```ts
await (await contract.setMessage("Hello from Fuji")).wait();
```

Verify:

```bash
npx hardhat run scripts/read.ts --network fuji
```

---

## Interactive Console

Launch a console connected to Fuji:

```bash
npx hardhat console --network fuji
```

Connect to the deployed contract:

```js
const { ethers } = await network.connect();

const contract = await ethers.getContractAt(
  "HelloWorld",
  "YOUR_CONTRACT_ADDRESS"
);
```

Read state:

```js
await contract.message();
```

Update state:

```js
await (await contract.setMessage("Updated from Console")).wait();
```

Read updated value:

```js
await contract.message();
```

---

## Project Structure

```text
.
├── contracts/
│   └── HelloWorld.sol
├── scripts/
│   ├── deploy.ts
│   ├── read.ts
│   
├── hardhat.config.ts
├── package.json
├── tsconfig.json
└── .env
```

---

## Commands

```bash
# Compile
npx hardhat compile

# Deploy
npx hardhat run scripts/deploy.ts --network fuji

# Read contract state
npx hardhat run scripts/read.ts --network fuji

# Update contract state
npx hardhat run scripts/update.ts --network fuji

# Interactive console
npx hardhat console --network fuji
```

