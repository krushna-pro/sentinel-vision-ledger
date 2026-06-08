import "@nomicfoundation/hardhat-toolbox";
import "dotenv/config";

/** @type import('hardhat/config').HardhatUserConfig */
export default {
  solidity: "0.8.24",
  networks: {
    // Local Hardhat Network
    localhost: {
      url: "http://127.0.0.1:8545"
    },
    // Example Polygon Mumbai Testnet (now Amoy)
    // amoy: {
    //   url: process.env.BLOCKCHAIN_RPC_URL || "",
    //   accounts: process.env.PRIVATE_KEY !== undefined ? [process.env.PRIVATE_KEY] : [],
    // }
  }
};
