import Table from "../components/Table";

const payoutColumns = [
  { key: "id",      label: "Payout ID" },
  { key: "user",    label: "User / Partner", type: "user" },
  { key: "type",    label: "Type",           type: "payoutType" },
  { key: "branch",  label: "Branch" },
  { key: "amount",  label: "Amount" },
  { key: "status",  label: "Status",         type: "payoutStatus" },
  { key: "joined",  label: "Date & Time",    type: "dateTime" },
  { key: "actions", label: "Action",         type: "payoutActions" },
];

const payoutFilters = [
  {
    key: "type",
    label: "Payout Type",
    options: ["All Payout Types", "Rider Payout", "Partner Payout", "Branch Payout"],
  },
  {
    key: "branch",
    label: "Branch",
    options: [
      "All Branches",
      "MG Road, Bangalore",
      "Koramangala, Bangalore",
      "Indiranagar, Bangalore",
      "Whitefield, Bangalore",
      "HSR Layout, Bangalore",
      "Electronic City, Bangalore",
      "Jayangar, Bangalore",
      "Marathahalli, Bangalore",
      "Bellandur, Bangalore",
      "Yelahanka, Bangalore",
    ],
  },
  {
    key: "status",
    label: "Status",
    options: ["All Status", "Completed", "Processing", "Pending", "Failed"],
  },
];

const payoutData = [
  { id: "PYN-2024-00521", name: "Rohit Singh",   email: "rohit.singh@pravzo.com",   avatar: "RS", avatarBg: "bg-blue-500",    partnerId: "PR-2024-1023", type: "Rider Payout",   branch: "MG Road, Bangalore",           branchCode: "BR-001", amount: "₹8,450.00",   status: "Completed",  joined: "31 May 2024", time: "10:30:45 AM" },
  { id: "PYN-2024-00520", name: "Priya Sharma",  email: "priya.sharma@pravzo.com",  avatar: "PS", avatarBg: "bg-pink-500",    partnerId: "PR-2024-1024", type: "Partner Payout", branch: "Koramangala, Bangalore",        branchCode: "BR-002", amount: "₹24,750.00",  status: "Completed",  joined: "31 May 2024", time: "10:15:32 AM" },
  { id: "PYN-2024-00519", name: "Amit Verma",    email: "amit.verma@pravzo.com",    avatar: "AV", avatarBg: "bg-emerald-500", partnerId: "RD-2024-5567", type: "Rider Payout",   branch: "Indiranagar, Bangalore",        branchCode: "BR-003", amount: "₹5,650.00",   status: "Processing", joined: "31 May 2024", time: "10:05:12 AM" },
  { id: "PYN-2024-00518", name: "Vikram Singh",  email: "vikram.singh@pravzo.com",  avatar: "VS", avatarBg: "bg-cyan-500",    partnerId: "PR-2024-1025", type: "Partner Payout", branch: "Whitefield, Bangalore",         branchCode: "BR-004", amount: "₹18,900.00",  status: "Completed",  joined: "31 May 2024", time: "09:58:44 AM" },
  { id: "PYN-2024-00517", name: "Neha Gupta",    email: "neha.gupta@pravzo.com",    avatar: "NG", avatarBg: "bg-orange-500",  partnerId: "RD-2024-5568", type: "Rider Payout",   branch: "HSR Layout, Bangalore",         branchCode: "BR-005", amount: "₹6,780.00",   status: "Pending",    joined: "31 May 2024", time: "09:45:20 AM" },
  { id: "PYN-2024-00516", name: "Anita Sharma",  email: "anita.sharma@pravzo.com",  avatar: "AS", avatarBg: "bg-rose-500",    partnerId: "PR-2024-1026", type: "Partner Payout", branch: "Electronic City, Bangalore",    branchCode: "BR-006", amount: "₹22,400.00",  status: "Completed",  joined: "31 May 2024", time: "09:30:10 AM" },
  { id: "PYN-2024-00515", name: "Sandeep Yadav", email: "sandeep.yadav@pravzo.com", avatar: "SY", avatarBg: "bg-violet-500",  partnerId: "RD-2024-5569", type: "Rider Payout",   branch: "Jayanagar, Bangalore",          branchCode: "BR-007", amount: "₹4,250.00",   status: "Failed",     joined: "31 May 2024", time: "09:25:00 AM" },
  { id: "PYN-2024-00514", name: "Rahul Kumar",   email: "rahul.kumar@pravzo.com",   avatar: "RK", avatarBg: "bg-teal-500",    partnerId: "PR-2024-1027", type: "Partner Payout", branch: "Marathahalli, Bangalore",       branchCode: "BR-008", amount: "₹31,500.00",  status: "Processing", joined: "31 May 2024", time: "10:28:10 AM" },
  { id: "PYN-2024-00513", name: "Mohit Agarwal", email: "mohit.agarwal@pravzo.com", avatar: "MA", avatarBg: "bg-indigo-500",  partnerId: "RD-2024-5570", type: "Rider Payout",   branch: "Bellandur, Bangalore",          branchCode: "BR-009", amount: "₹3,980.00",   status: "Completed",  joined: "31 May 2024", time: "08:55:46 AM" },
  { id: "PYN-2024-00512", name: "Karan Patel",   email: "karan.patel@pravzo.com",   avatar: "KP", avatarBg: "bg-amber-500",   partnerId: "PR-2024-1028", type: "Partner Payout", branch: "Yelahanka, Bangalore",          branchCode: "BR-010", amount: "₹15,800.00",  status: "Pending",    joined: "31 May 2024", time: "08:40:33 AM" },
];

export default function PayoutTable() {
  return (
    <Table
      data={payoutData}
      columns={payoutColumns}
      filters={payoutFilters}
      searchKeys={["id", "name", "email", "branch"]}
      totalCount={2457}
    />
  );
}