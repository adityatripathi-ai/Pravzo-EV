import Table from "../components/Table";

// ─── Data ─────────────────────────────────────────────────────────────────────
const users = [
  {
    name: "Aditya Tripathi", id: "USR12548", email: "aditya@gmail.com",
    phone: "+91 9123456780", role: "Rider", branch: "Lucknow Main",
    status: "Active", kyc: "Verified", joined: "12 May 2024", time: "10:30 AM",
    avatar: "AT", avatarBg: "bg-blue-500",
  },
  {
    name: "Rahul Kumar", id: "USR12547", email: "rahul.kumar@gmail.com",
    phone: "+91 9988776655", role: "Partner", branch: "Delhi Branch",
    status: "Active", kyc: "Verified", joined: "10 May 2024", time: "04:15 PM",
    avatar: "RK", avatarBg: "bg-orange-500",
  },
  {
    name: "Priya Sharma", id: "USR12546", email: "priya.sharma@gmail.com",
    phone: "+91 8877665544", role: "Rider", branch: "Noida Branch",
    status: "Active", kyc: "Pending", joined: "08 May 2024", time: "01:20 PM",
    avatar: "PS", avatarBg: "bg-pink-500",
  },
  {
    name: "Amit Verma", id: "USR12545", email: "amit.verma@gmail.com",
    phone: "+91 7766554433", role: "Rider", branch: "Lucknow Main",
    status: "Blocked", kyc: "Rejected", joined: "05 May 2024", time: "11:45 AM",
    avatar: "AV", avatarBg: "bg-red-500",
  },
  {
    name: "Vikram Singh", id: "USR12544", email: "vikram.singh@gmail.com",
    phone: "+91 8655443322", role: "Partner", branch: "Kanpur Branch",
    status: "Active", kyc: "Verified", joined: "03 May 2024", time: "09:30 AM",
    avatar: "VS", avatarBg: "bg-green-600",
  },
  {
    name: "Neha Gupta", id: "USR12543", email: "neha.gupta@gmail.com",
    phone: "+91 5544332211", role: "Rider", branch: "Gorakhpur Branch",
    status: "Active", kyc: "Pending", joined: "01 May 2024", time: "06:20 PM",
    avatar: "NG", avatarBg: "bg-purple-500",
  },
  {
    name: "Sandeep Yadav", id: "USR12542", email: "sandeep.yadav@gmail.com",
    phone: "+91 4433221100", role: "Partner", branch: "Varanasi Branch",
    status: "Active", kyc: "Verified", joined: "29 Apr 2024", time: "05:10 PM",
    avatar: "SY", avatarBg: "bg-teal-500",
  },
  {
    name: "Mohit Agarwal", id: "USR12541", email: "mohit.agarwal@gmail.com",
    phone: "+91 3322110099", role: "Rider", branch: "Delhi Branch",
    status: "Active", kyc: "Verified", joined: "27 Apr 2024", time: "02:40 PM",
    avatar: "MA", avatarBg: "bg-yellow-600",
  },
];

// ─── Column config ────────────────────────────────────────────────────────────
// key   → row[key] se value nikalega
// label → thead heading
// type  → Table ke RenderCell switch case se match karega
const columns = [
  { key: "name",   label: "User",         type: "user" },
  { key: "email",  label: "Email / Phone", type: "emailPhone" },
  { key: "role",   label: "Role",         type: "role" },
  { key: "branch", label: "Branch",       type: "text" },
  { key: "status", label: "Status",       type: "status" },
  { key: "kyc",    label: "KYC Status",   type: "kyc" },
  { key: "joined", label: "Joined On",    type: "dateTime" },
  { key: "action", label: "Action",       type: "actions" },
];

// ─── Filter config ────────────────────────────────────────────────────────────
// key     → row ka wahi field jis par filter lagega
// options → pehla option "All X" hona chahiye (yahi default rahega)
const filters = [
  {
    key: "role",
    label: "Role",
    options: ["All Roles", "Rider", "Partner", "Customer", "Admin"],
  },
  {
    key: "status",
    label: "Status",
    options: ["All Status", "Active", "Blocked", "Inactive"],
  },
  {
    key: "branch",
    label: "Branch",
    options: [
      "All Branches",
      "Lucknow Main",
      "Delhi Branch",
      "Noida Branch",
      "Kanpur Branch",
      "Gorakhpur Branch",
      "Varanasi Branch",
    ],
  },
];

// ─── Component ────────────────────────────────────────────────────────────────
export default function UserTable() {
  return (
    <Table
      data={users}
      columns={columns}
      filters={filters}
      searchKeys={["name", "email", "phone"]}
      totalCount={12458}
    />
  );
}