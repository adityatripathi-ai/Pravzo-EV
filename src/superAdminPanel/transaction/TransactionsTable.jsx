import Table from "../components/Table"; // 👈 same reusable Table.jsx, koi change nahi

// ─── Columns (Transactions page screenshot ke hisaab se, sirf existing types) ──
const transactionColumns = [
  { key: "id",           label: "Transaction ID" },              // default text
  { key: "user",         label: "User",            type: "user" },
  { key: "role",         label: "Role",            type: "role" },
  { key: "type",         label: "Transaction Type", type: "transactionType" },
  { key: "module",       label: "Module",          type: "module" },
  { key: "detailsTitle", label: "Details" },                      // default text
  { key: "amount",       label: "Amount" },                       // default text
  { key: "status",       label: "Status",          type: "financeStatus" },
  { key: "joined",       label: "Date & Time",     type: "dateTime" },
  { key: "actions",      label: "Action",          type: "actions" },
];

// ─── Filters (screenshot ke 4 dropdowns: Modules / Types / Branches / Status) ──
const transactionFilters = [
  {
    key: "module",
    label: "Module",
    options: ["All Modules", "Transactions", "Payout Management", "Refund Management", "Expense Management", "Invoice Management", "Settlements", "Tax Management"],
  },
  {
    key: "type",
    label: "Type",
    options: ["All Transaction Types", "Ride Payment", "Payout", "Refund", "Subscription", "Expense", "Invoice", "Settlement", "Adjustment", "Tax"],
  },
  {
    key: "branch",
    label: "Branch",
    options: ["All Branches", "MG Road, Bangalore", "Koramangala, Bangalore", "Indiranagar, Bangalore", "Whitefield, Bangalore", "HSR Layout, Bangalore", "Head Office"],
  },
  {
    key: "status",
    label: "Status",
    options: ["All Status", "Success", "Refunded", "Pending", "Failed"],
  },
];

// ─── Sample data (Transactions page screenshot ki 10 rows, amounts verified) ──
const transactionData = [
  { id: "TXN-2024-00125", name: "Amit Verma",   avatar: "AV", avatarBg: "bg-blue-500",    role: "Super Admin",     type: "Ride Payment", module: "Transactions",       branch: "MG Road, Bangalore",       detailsTitle: "Ride payment received — Order ID: BK-2024-0156",   amount: "₹350.00",      status: "Success",  joined: "31 May 2024", time: "10:30:45 AM" },
  { id: "TXN-2024-00124", name: "Priya Sharma", avatar: "PS", avatarBg: "bg-pink-500",    role: "Finance Manager", type: "Payout",       module: "Payout Management",  branch: "MG Road, Bangalore",       detailsTitle: "Branch payout released — MG Road, Bangalore",      amount: "₹12,500.00",   status: "Success",  joined: "31 May 2024", time: "10:15:32 AM" },
  { id: "TXN-2024-00123", name: "Rahul Kumar",  avatar: "RK", avatarBg: "bg-emerald-500", role: "Accountant",      type: "Refund",       module: "Refund Management",  branch: "Indiranagar, Bangalore",   detailsTitle: "Customer refund processed — Ref ID: REF-2024-0087", amount: "₹250.00",      status: "Refunded", joined: "31 May 2024", time: "10:05:12 AM" },
  { id: "TXN-2024-00122", name: "Neha Gupta",   avatar: "NG", avatarBg: "bg-orange-500",  role: "Finance Manager", type: "Subscription", module: "Transactions",       branch: "HSR Layout, Bangalore",    detailsTitle: "Subscription renewal — Premium Monthly",           amount: "₹999.00",      status: "Success",  joined: "31 May 2024", time: "09:58:44 AM" },
  { id: "TXN-2024-00121", name: "Vikram Singh", avatar: "VS", avatarBg: "bg-cyan-500",    role: "Branch Manager",  type: "Expense",      module: "Expense Management", branch: "Koramangala, Bangalore",   detailsTitle: "Battery replacement expense — Koramangala",        amount: "₹4,850.00",    status: "Success",  joined: "31 May 2024", time: "09:45:20 AM" },
  { id: "TXN-2024-00120", name: "Anita Sharma", avatar: "AS", avatarBg: "bg-rose-500",    role: "Accountant",      type: "Invoice",      module: "Invoice Management", branch: "Whitefield, Bangalore",    detailsTitle: "Invoice generated — INV-2024-0065",                 amount: "₹24,300.00",   status: "Success",  joined: "31 May 2024", time: "09:30:10 AM" },
  { id: "TXN-2024-00119", name: "System",       avatar: "SY", avatarBg: "bg-slate-600",  role: "System",          type: "Settlement",   module: "Settlements",        branch: "Head Office",              detailsTitle: "Daily settlement completed — 30 May 2024",          amount: "-₹150.00",     status: "Success",  joined: "31 May 2024", time: "09:25:00 AM" },
  { id: "TXN-2024-00118", name: "Amit Verma",   avatar: "AV", avatarBg: "bg-blue-500",    role: "Super Admin",     type: "Adjustment",   module: "Transactions",       branch: "MG Road, Bangalore",       detailsTitle: "Manual adjustment — Price correction",              amount: "₹3,25,600.00", status: "Success",  joined: "31 May 2024", time: "09:10:28 AM" },
  { id: "TXN-2024-00117", name: "Priya Sharma", avatar: "PS", avatarBg: "bg-pink-500",    role: "Finance Manager", type: "Tax",          module: "Tax Management",     branch: "Koramangala, Bangalore",   detailsTitle: "GST payment — GSTIN: 29ABCDE1234F1Z5",              amount: "₹8,900.00",    status: "Success",  joined: "31 May 2024", time: "08:55:46 AM" },
  { id: "TXN-2024-00116", name: "Rahul Kumar",  avatar: "RK", avatarBg: "bg-emerald-500", role: "Accountant",      type: "Payout",       module: "Payout Management",  branch: "Indiranagar, Bangalore",   detailsTitle: "Partner payout — Partner ID: PR-2024-0023",         amount: "₹8,900.00",    status: "Pending",  joined: "31 May 2024", time: "08:40:33 AM" },
];

// ─── TransactionsTable: Table.jsx ko in props ke saath call kar rahe hain ───
export default function TransactionsTable() {
  return (
    <Table
      data={transactionData}
      columns={transactionColumns}
      filters={transactionFilters}
      searchKeys={["id", "name", "detailsTitle"]}
      totalCount={12543}
    />
  );
}