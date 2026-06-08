const { ethers } = require('ethers');
const AttendanceLogABI = require('../../../blockchain/artifacts/contracts/AttendanceLog.sol/AttendanceLog.json').abi;

class BlockchainService {
    constructor() {
        this.provider = new ethers.JsonRpcProvider(process.env.BLOCKCHAIN_RPC_URL);
        this.wallet = new ethers.Wallet(process.env.PRIVATE_KEY, this.provider);
        this.contract = new ethers.Contract(
            process.env.CONTRACT_ADDRESS,
            AttendanceLogABI,
            this.wallet
        );
    }

    async logAttendance(studentId, attendanceHash) {
        try {
            const tx = await this.contract.storeAttendance(studentId, attendanceHash);
            const receipt = await tx.wait();
            return receipt.hash;
        } catch (error) {
            console.error('Blockchain error:', error);
            throw new Error('Failed to store log on blockchain');
        }
    }

    async verifyAttendance(logId) {
        try {
            return await this.contract.verifyAttendance(logId);
        } catch (error) {
            console.error('Blockchain verification error:', error);
            throw new Error('Failed to verify log on blockchain');
        }
    }
}

module.exports = new BlockchainService();
