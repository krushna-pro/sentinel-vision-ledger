// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract AttendanceLog {
    struct Log {
        string studentId;
        string attendanceHash; // SHA-256 hash of the attendance record
        uint256 timestamp;
        address verifiedBy;
    }

    mapping(bytes32 => Log) public logs;
    event LogStored(string studentId, string attendanceHash, uint256 timestamp);

    function storeAttendance(string memory _studentId, string memory _attendanceHash) public {
        bytes32 logId = keccak256(abi.encodePacked(_studentId, _attendanceHash, block.timestamp));
        
        logs[logId] = Log({
            studentId: _studentId,
            attendanceHash: _attendanceHash,
            timestamp: block.timestamp,
            verifiedBy: msg.sender
        });

        emit LogStored(_studentId, _attendanceHash, block.timestamp);
    }

    function verifyAttendance(bytes32 _logId) public view returns (string memory, string memory, uint256, address) {
        Log memory log = logs[_logId];
        return (log.studentId, log.attendanceHash, log.timestamp, log.verifiedBy);
    }
}
