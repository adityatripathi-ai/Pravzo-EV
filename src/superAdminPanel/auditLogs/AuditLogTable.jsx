import Table from "../components/Table";

// ─── Data ─────────────────────────────────────────────────────────────────────
const logs = [
  {
    logId: "LOG125430",
    name: "Amit Verma", email: "amit.verma@pravzo.com",
    avatar: "AV", avatarBg: "bg-indigo-500",
    role: "Super Admin",
    action: "Login", actionSub: "User Login",
    module: "Authentication",
    details: "User logged in successfully",
    ip: "192.168.1.10",
    status: "Success",
    joined: "31 May 2024", time: "10:30:45 AM",
  },
  {
    logId: "LOG125429",
    name: "Priya Sharma", email: "priya.sharma@pravzo.com",
    avatar: "PS", avatarBg: "bg-pink-500",
    role: "Branch Admin",
    action: "Update Branch", actionSub: "Branch Updated",
    module: "Branch Management",
    details: "Updated branch details for Delhi Central Branch",
    ip: "192.168.1.25",
    status: "Success",
    joined: "31 May 2024", time: "10:15:32 AM",
  },
  {
    logId: "LOG125428",
    name: "Rahul Kumar", email: "rahul.kumar@pravzo.com",
    avatar: "RK", avatarBg: "bg-orange-500",
    role: "Finance Manager",
    action: "Create Payment", actionSub: "Payment Created",
    module: "Payments & Finance",
    details: "Created payment of ₹3,250 via UPI",
    ip: "192.168.1.18",
    status: "Success",
    joined: "31 May 2024", time: "10:05:12 AM",
  },
  {
    logId: "LOG125427",
    name: "Neha Gupta", email: "neha.gupta@pravzo.com",
    avatar: "NG", avatarBg: "bg-purple-500",
    role: "Admin",
    action: "Delete Vehicle", actionSub: "Vehicle Deleted",
    module: "Fleet Management",
    details: "Deleted vehicle EBIKE-1254 from inventory",
    ip: "192.168.1.30",
    status: "Success",
    joined: "31 May 2024", time: "09:58:44 AM",
  },
  {
    logId: "LOG125426",
    name: "Vikram Singh", email: "vikram.singh@pravzo.com",
    avatar: "VS", avatarBg: "bg-teal-500",
    role: "Branch Manager",
    action: "Update Booking", actionSub: "Booking Updated",
    module: "Booking Management",
    details: "Updated booking BK12548 status",
    ip: "192.168.1.21",
    status: "Success",
    joined: "31 May 2024", time: "09:45:20 AM",
  },
  {
    logId: "LOG125425",
    name: "System", email: "system@pravzo.com",
    avatar: "SY", avatarBg: "bg-indigo-400",
    role: "System",
    action: "Backup Completed", actionSub: "System Backup",
    module: "System Settings",
    details: "Database backup completed successfully",
    ip: "192.168.1.1",
    status: "Success",
    joined: "31 May 2024", time: "09:30:10 AM",
  },
  {
    logId: "LOG125424",
    name: "Amit Verma", email: "amit.verma@pravzo.com",
    avatar: "AV", avatarBg: "bg-indigo-500",
    role: "Super Admin",
    action: "Change Role", actionSub: "Role Updated",
    module: "Admin Management",
    details: "Changed role of user rahul.kumar@pravzo.com",
    ip: "192.168.1.10",
    status: "Success",
    joined: "31 May 2024", time: "09:20:55 AM",
  },
  {
    logId: "LOG125423",
    name: "Unknown User", email: "unknown@ip.com",
    avatar: "?", avatarBg: "bg-gray-500",
    role: "Guest",
    action: "Failed Login", actionSub: "Login Failed",
    module: "Authentication",
    details: "Failed login attempt with invalid credentials",
    ip: "192.168.1.55",
    status: "Failed",
    joined: "31 May 2024", time: "09:10:28 AM",
  },
  {
    logId: "LOG125422",
    name: "Security System", email: "security@pravzo.com",
    avatar: "SS", avatarBg: "bg-red-500",
    role: "System",
    action: "Suspicious Activity", actionSub: "Security Alert",
    module: "Security",
    details: "Multiple failed login attempts detected",
    ip: "192.168.1.55",
    status: "Detected",
    joined: "31 May 2024", time: "09:05:11 AM",
  },
  {
    logId: "LOG125421",
    name: "Priya Sharma", email: "priya.sharma@pravzo.com",
    avatar: "PS", avatarBg: "bg-pink-500",
    role: "Branch Admin",
    action: "Export Report", actionSub: "Report Exported",
    module: "Reports & Analytics",
    details: "Exported Branch Performance Report",
    ip: "192.168.1.25",
    status: "Success",
    joined: "31 May 2024", time: "08:55:46 AM",
  },
];

// ─── Column config ─────────────────────────────────────────────────────────────
const columns = [
  { key: "logId",   label: "Log ID",     type: "logId"     },
  { key: "name",    label: "User",       type: "user"      },
  { key: "role",    label: "Role",       type: "auditRole" },
  { key: "action",  label: "Action",     type: "logAction" },
  { key: "module",  label: "Module",     type: "moduleTag" },
  { key: "details", label: "Details",    type: "logDetail" },
  { key: "ip",      label: "IP Address", type: "ipAddress" },
  { key: "status",  label: "Status",     type: "logStatus" },
  { key: "joined",  label: "Date & Time",type: "dateTime"  },
  { key: "action",  label: "Action",     type: "logActions"},
];

// ─── Filter config ─────────────────────────────────────────────────────────────
const filters = [
  {
    key: "module",
    label: "Module",
    options: [
      "All Modules",
      "Authentication",
      "Branch Management",
      "Payments & Finance",
      "Fleet Management",
      "Booking Management",
      "System Settings",
      "Security",
      "Admin Management",
      "Reports & Analytics",
    ],
  },
  {
    key: "action",
    label: "Action",
    options: [
      "All Actions",
      "Login",
      "Update Branch",
      "Create Payment",
      "Delete Vehicle",
      "Update Booking",
      "Backup Completed",
      "Change Role",
      "Failed Login",
      "Suspicious Activity",
      "Export Report",
    ],
  },
  {
    key: "status",
    label: "Status",
    options: ["All Status", "Success", "Failed", "Detected"],
  },
];

// ─── Component ─────────────────────────────────────────────────────────────────
export default function AuditLogTable() {
  return (
    <Table
      data={logs}
      columns={columns}
      filters={filters}
      searchKeys={["logId", "name", "email", "ip", "action", "module"]}
      totalCount={125430}
    />
  );
}