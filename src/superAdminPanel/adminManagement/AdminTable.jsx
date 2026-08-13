import Table from "../components/Table";

// ─── Admin Data (extracted from Admin Management dashboard) ───────────────────
const admins = [
  {
    id: "ADM001",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@pravzo.com",
    role: "Super Admin",
    department: "IT Department",
    permissions: 28,
    status: "Active",
    lastLogin: "31 May 2024 10:30 AM",
    avatar: "RK",
    avatarBg: "bg-blue-600",
  },
  {
    id: "ADM002",
    name: "Priya Sharma",
    email: "priya.sharma@pravzo.com",
    role: "Admin",
    department: "Operations",
    permissions: 18,
    status: "Active",
    lastLogin: "31 May 2024 09:15 AM",
    avatar: "PS",
    avatarBg: "bg-purple-600",
  },
  {
    id: "ADM003",
    name: "Amit Verma",
    email: "amit.verma@pravzo.com",
    role: "Branch Manager",
    department: "Branch Operations",
    permissions: 15,
    status: "Active",
    lastLogin: "30 May 2024 06:45 PM",
    avatar: "AV",
    avatarBg: "bg-amber-500",
  },
  {
    id: "ADM004",
    name: "Neha Gupta",
    email: "neha.gupta@pravzo.com",
    role: "Support Admin",
    department: "Customer Support",
    permissions: 12,
    status: "Active",
    lastLogin: "30 May 2024 04:20 PM",
    avatar: "NG",
    avatarBg: "bg-green-600",
  },
  {
    id: "ADM005",
    name: "Vikram Singh",
    email: "vikram.singh@pravzo.com",
    role: "Finance Admin",
    department: "Finance",
    permissions: 14,
    status: "Active",
    lastLogin: "30 May 2024 02:10 PM",
    avatar: "VS",
    avatarBg: "bg-teal-600",
  },
  {
    id: "ADM006",
    name: "Ankit Sharma",
    email: "ankit.sharma@pravzo.com",
    role: "Content Manager",
    department: "Marketing",
    permissions: 10,
    status: "Inactive",
    lastLogin: "29 May 2024 11:30 AM",
    avatar: "AS",
    avatarBg: "bg-red-500",
  },
  {
    id: "ADM007",
    name: "Sandeep Mishra",
    email: "sandeep.mishra@pravzo.com",
    role: "Support Admin",
    department: "Customer Support",
    permissions: 12,
    status: "Active",
    lastLogin: "29 May 2024 10:05 AM",
    avatar: "SM",
    avatarBg: "bg-indigo-600",
  },
  {
    id: "ADM008",
    name: "Yogesh Patel",
    email: "yogesh.patel@pravzo.com",
    role: "Branch Manager",
    department: "Branch Operations",
    permissions: 15,
    status: "Suspended",
    lastLogin: "28 May 2024 05:40 PM",
    avatar: "YP",
    avatarBg: "bg-yellow-600",
  },
];

// ─── Column config ────────────────────────────────────────────────────────────
const columns = [
  { key: "name",        label: "Admin",           type: "admin" },
  { key: "email",       label: "Email",           type: "text" },
  { key: "role",        label: "Role",            type: "role" },
  { key: "department",  label: "Department",      type: "text" },
  { key: "permissions", label: "Permissions",     type: "permissions" },
  { key: "status",      label: "Status",          type: "status" },
  { key: "lastLogin",   label: "Last Login",      type: "text" },
  { key: "action",      label: "Action",          type: "actions" },
];

// ─── Filter config ────────────────────────────────────────────────────────────
const filters = [
  {
    key: "role",
    label: "Role",
    options: [
      "All Roles",
      "Super Admin",
      "Admin",
      "Branch Manager",
      "Support Admin",
      "Finance Admin",
      "Content Manager",
    ],
  },
  {
    key: "status",
    label: "Status",
    options: ["All Status", "Active", "Inactive", "Suspended"],
  },
  {
    key: "department",
    label: "Department",
    options: [
      "All Departments",
      "IT Department",
      "Operations",
      "Branch Operations",
      "Customer Support",
      "Finance",
      "Marketing",
    ],
  },
];

// ─── Component ────────────────────────────────────────────────────────────────
export default function AdminTable() {
  return (
    <Table
      data={admins}
      columns={columns}
      filters={filters}
      searchKeys={["name", "email", "role", "department"]}
      totalCount={48}
      cellTypes={{
        admin: "adminCell",
        role: "roleCell",
        permissions: "permissionsCell",
      }}
    />
  );
}