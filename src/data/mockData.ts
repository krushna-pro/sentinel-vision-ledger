// Mock data for the entire app — replace with real API later.

export const attendanceWeekly = [
  { day: "Mon", present: 412, absent: 38, late: 22 },
  { day: "Tue", present: 428, absent: 30, late: 14 },
  { day: "Wed", present: 395, absent: 52, late: 25 },
  { day: "Thu", present: 441, absent: 21, late: 10 },
  { day: "Fri", present: 402, absent: 45, late: 25 },
  { day: "Sat", present: 318, absent: 132, late: 22 },
];

export const engagementHourly = Array.from({ length: 9 }, (_, i) => ({
  hour: `${8 + i}:00`,
  attention: Math.round(60 + Math.random() * 35),
  phoneUse: Math.round(5 + Math.random() * 20),
  sleeping: Math.round(Math.random() * 8),
}));

export const monthlyTrend = [
  { m: "Jan", rate: 88 }, { m: "Feb", rate: 90 }, { m: "Mar", rate: 86 },
  { m: "Apr", rate: 92 }, { m: "May", rate: 94 }, { m: "Jun", rate: 91 },
  { m: "Jul", rate: 89 }, { m: "Aug", rate: 93 }, { m: "Sep", rate: 95 },
  { m: "Oct", rate: 96 }, { m: "Nov", rate: 94 }, { m: "Dec", rate: 97 },
];

export const departmentSplit = [
  { name: "Computer Sci.", value: 320 },
  { name: "Electronics", value: 210 },
  { name: "Mechanical", value: 180 },
  { name: "Civil", value: 140 },
  { name: "Business", value: 260 },
];

const firstNames = ["Aarav","Diya","Rohan","Ishita","Kabir","Ananya","Vivaan","Saanvi","Arjun","Meera","Yash","Riya","Aditya","Tara","Krishna","Zara","Neel","Aisha","Reyansh","Myra"];
const lastNames = ["Sharma","Patel","Kumar","Singh","Reddy","Iyer","Gupta","Khan","Mehta","Nair","Das","Joshi","Verma","Bose","Rao"];
const depts = ["Computer Sci.","Electronics","Mechanical","Civil","Business"];
const years = ["1st","2nd","3rd","4th"];

const rand = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

export type Student = {
  id: string;
  rollNo: string;
  name: string;
  email: string;
  department: string;
  year: string;
  attendance: number;
  behaviorScore: number;
  blockchainVerified: boolean;
  status: "Present" | "Absent" | "Late";
  avatar: string;
};

export const students: Student[] = Array.from({ length: 48 }, (_, i) => {
  const first = rand(firstNames);
  const last = rand(lastNames);
  const name = `${first} ${last}`;
  return {
    id: `STU-${1000 + i}`,
    rollNo: `2024${String(100 + i).padStart(4, "0")}`,
    name,
    email: `${first.toLowerCase()}.${last.toLowerCase()}@university.edu`,
    department: rand(depts),
    year: rand(years),
    attendance: Math.round(70 + Math.random() * 28),
    behaviorScore: Math.round(60 + Math.random() * 38),
    blockchainVerified: Math.random() > 0.15,
    status: rand(["Present","Present","Present","Absent","Late"]) as Student["status"],
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
  };
});

export type Teacher = {
  id: string;
  name: string;
  email: string;
  department: string;
  assignedClassrooms: string[];
  permissions: ("monitor"|"analytics"|"reports"|"admin")[];
  avatar: string;
};

export const teachers: Teacher[] = Array.from({ length: 12 }, (_, i) => {
  const first = rand(firstNames);
  const last = rand(lastNames);
  const name = `Prof. ${first} ${last}`;
  return {
    id: `TCH-${100 + i}`,
    name,
    email: `${first.toLowerCase()}.${last.toLowerCase()}@university.edu`,
    department: rand(depts),
    assignedClassrooms: [`Room ${101 + i}`, `Lab ${i + 1}`].slice(0, 1 + (i % 2)),
    permissions: ["monitor","analytics","reports"].slice(0, 1 + (i % 3)) as Teacher["permissions"],
    avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`,
  };
});

export type AttendanceRecord = {
  id: string;
  date: string;
  studentId: string;
  studentName: string;
  className: string;
  status: "Present" | "Absent" | "Late";
  txHash: string;
  confidence: number;
};

const classes = ["CS-301", "EC-202", "ME-401", "CV-101", "BBA-203"];

export const attendanceRecords: AttendanceRecord[] = students.flatMap((s, idx) =>
  Array.from({ length: 3 }, (_, j) => {
    const date = new Date();
    date.setDate(date.getDate() - j);
    return {
      id: `ATT-${idx}-${j}`,
      date: date.toISOString().slice(0, 10),
      studentId: s.id,
      studentName: s.name,
      className: rand(classes),
      status: rand(["Present","Present","Present","Absent","Late"]) as AttendanceRecord["status"],
      txHash: `0x${Math.random().toString(16).slice(2, 10)}${Math.random().toString(16).slice(2, 10)}${Math.random().toString(16).slice(2, 10)}`,
      confidence: Math.round(85 + Math.random() * 14),
    };
  })
);

export const liveFeeds = [
  { id: "CAM-01", room: "Room 101 — CS Lecture", students: 42, present: 38, alerts: 1 },
  { id: "CAM-02", room: "Room 204 — Physics", students: 36, present: 34, alerts: 0 },
  { id: "CAM-03", room: "Lab 3 — Programming", students: 28, present: 26, alerts: 2 },
  { id: "CAM-04", room: "Auditorium A", students: 120, present: 112, alerts: 3 },
  { id: "CAM-05", room: "Room 502 — Math", students: 38, present: 35, alerts: 0 },
  { id: "CAM-06", room: "Lab 7 — Electronics", students: 24, present: 22, alerts: 1 },
];

export const aiAlerts = [
  { id: 1, type: "Phone Detected", room: "Room 101", student: "Aarav Sharma", time: "2 min ago", severity: "low" },
  { id: 2, type: "Sleeping", room: "Room 204", student: "Diya Patel", time: "5 min ago", severity: "medium" },
  { id: 3, type: "Unknown Face", room: "Lab 3", student: "Unidentified", time: "8 min ago", severity: "high" },
  { id: 4, type: "Low Engagement", room: "Auditorium A", student: "Rohan Kumar", time: "12 min ago", severity: "low" },
  { id: 5, type: "Phone Detected", room: "Room 502", student: "Ishita Singh", time: "15 min ago", severity: "low" },
];

export const blockchainTxs = attendanceRecords.slice(0, 14).map((r, i) => ({
  hash: r.txHash,
  block: 18_452_330 + i,
  timestamp: `${i + 1} min ago`,
  student: r.studentName,
  className: r.className,
  status: i === 3 ? "Pending" : "Confirmed",
  gas: (0.0001 + Math.random() * 0.0005).toFixed(6),
}));

export const heatmapData = Array.from({ length: 7 }, (_, d) =>
  Array.from({ length: 9 }, (_, h) => ({
    day: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][d],
    hour: 8 + h,
    value: Math.round(Math.random() * 100),
  }))
).flat();

export const reports = [
  { id: "RPT-001", title: "Weekly Attendance Summary", date: "2025-05-26", type: "Attendance", size: "1.2 MB" },
  { id: "RPT-002", title: "AI Behavior Analytics — May", date: "2025-05-25", type: "Behavior", size: "2.8 MB" },
  { id: "RPT-003", title: "Blockchain Verification Audit", date: "2025-05-24", type: "Blockchain", size: "0.9 MB" },
  { id: "RPT-004", title: "Classroom Engagement Report", date: "2025-05-22", type: "Engagement", size: "1.7 MB" },
  { id: "RPT-005", title: "Top Performers — Q2", date: "2025-05-20", type: "Performance", size: "0.6 MB" },
];
