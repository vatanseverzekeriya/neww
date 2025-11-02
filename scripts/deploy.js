const hre = require("hardhat");

async function main() {
  console.log("Starting MyAltCoin deployment...");

  // Get the deployer's address
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);

  // Get account balance
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", hre.ethers.formatEther(balance), "ETH");

  // Initial supply: 10 million tokens
  const INITIAL_SUPPLY = 10_000_000;

  // Deploy the contract
  console.log(`\nDeploying MyAltCoin with initial supply of ${INITIAL_SUPPLY.toLocaleString()} tokens...`);
  const MyAltCoin = await hre.ethers.getContractFactory("MyAltCoin");
  const token = await MyAltCoin.deploy(INITIAL_SUPPLY);

  await token.waitForDeployment();

  const tokenAddress = await token.getAddress();
  console.log("✅ MyAltCoin deployed to:", tokenAddress);

  // Display token information
  const name = await token.name();
  const symbol = await token.symbol();
  const decimals = await token.decimals();
  const totalSupply = await token.totalSupply();
  const maxSupply = await token.MAX_SUPPLY();
  const owner = await token.owner();

  console.log("\n📊 Token Information:");
  console.log("━".repeat(50));
  console.log("Name:", name);
  console.log("Symbol:", symbol);
  console.log("Decimals:", decimals.toString());
  console.log("Total Supply:", hre.ethers.formatEther(totalSupply), symbol);
  console.log("Max Supply:", hre.ethers.formatEther(maxSupply), symbol);
  console.log("Owner:", owner);
  console.log("━".repeat(50));

  // Display network information
  const network = await hre.ethers.provider.getNetwork();
  console.log("\n🌐 Network Information:");
  console.log("━".repeat(50));
  console.log("Network Name:", network.name);
  console.log("Chain ID:", network.chainId.toString());
  console.log("━".repeat(50));

  // Verification instructions
  console.log("\n📝 To verify the contract on Etherscan, run:");
  console.log(`npx hardhat verify --network ${network.name} ${tokenAddress} ${INITIAL_SUPPLY}`);

  console.log("\n✨ Deployment complete!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:");
    console.error(error);
    process.exit(1);
  });
