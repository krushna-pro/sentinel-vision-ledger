import hre from "hardhat";

async function main() {
  const AttendanceLog = await hre.ethers.getContractFactory("AttendanceLog");
  const attendanceLog = await AttendanceLog.deploy();

  await attendanceLog.waitForDeployment();

  console.log(
    `AttendanceLog deployed to: ${await attendanceLog.getAddress()}`
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
