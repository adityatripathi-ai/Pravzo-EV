import Table from "../components/Table"; // 👈 apna existing Table.jsx jaisa hai waisa hi use ho raha hai

// ─── Columns (sirf wahi "type" use kiye jo aapke Table.jsx mein already hain:
//     transactionType, module, financeStatus, user, dateTime, actions, role) ──
const financeColumns = [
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

// ─── Filters (UI ke "All Modules" / "All Transaction Types" / "All Status" dropdowns) ──
const financeFilters = [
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
    key: "status",
    label: "Status",
    options: ["All Status", "Success", "Refunded", "Pending", "Failed"],
  },
];

// ─── Sample data (screenshot ki 10 rows) ────────────────────────────────────
const financeData = [
  { id: "TXN-2024-00125", name: "Amit Verma",   avatar: "AV", avatarBg: "bg-blue-500",    role: "Super Admin",     type: "Ride Payment", module: "Transactions",       detailsTitle: "Ride payment received — Order ID: BK-2024-0156",   amount: "₹350.00",    status: "Success",  joined: "31 May 2024", time: "10:30:45 AM" },
  { id: "TXN-2024-00124", name: "Priya Sharma", avatar: "PS", avatarBg: "bg-pink-500",    role: "Finance Manager", type: "Payout",       module: "Payout Management",  detailsTitle: "Branch payout released — MG Road, Bangalore",      amount: "₹12,500.00", status: "Success",  joined: "31 May 2024", time: "10:15:32 AM" },
  { id: "TXN-2024-00123", name: "Rahul Kumar",  avatar: "RK", avatarBg: "bg-emerald-500", role: "Accountant",      type: "Refund",       module: "Refund Management",  detailsTitle: "Customer refund processed — Ref ID: REF-2024-0087", amount: "₹250.00",   status: "Refunded", joined: "31 May 2024", time: "10:05:12 AM" },
  { id: "TXN-2024-00122", name: "Neha Gupta",   avatar: "NG", avatarBg: "bg-orange-500",  role: "Finance Manager", type: "Subscription", module: "Transactions",       detailsTitle: "Subscription renewal — Premium Monthly",           amount: "₹999.00",    status: "Success",  joined: "31 May 2024", time: "09:58:44 AM" },
  { id: "TXN-2024-00121", name: "Vikram Singh", avatar: "VS", avatarBg: "bg-cyan-500",    role: "Branch Manager",  type: "Expense",      module: "Expense Management", detailsTitle: "Battery replacement expense — Koramangala",        amount: "₹4,850.00",  status: "Success",  joined: "31 May 2024", time: "09:45:20 AM" },
  { id: "TXN-2024-00120", name: "Anita Sharma", avatar: "AS", avatarBg: "bg-rose-500",    role: "Accountant",      type: "Invoice",      module: "Invoice Management", detailsTitle: "Invoice generated — INV-2024-0065",                 amount: "₹24,300.00", status: "Success",  joined: "31 May 2024", time: "09:30:10 AM" },
  { id: "TXN-2024-00119", name: "System",       avatar: "SY", avatarBg: "bg-slate-600",  role: "System",          type: "Settlement",   module: "Settlements",        detailsTitle: "Daily settlement completed — 30 May 2024",          amount: "-₹150.00",   status: "Success",  joined: "31 May 2024", time: "09:25:00 AM" },
  { id: "TXN-2024-00118", name: "Amit Verma",   avatar: "AV", avatarBg: "bg-blue-500",    role: "Super Admin",     type: "Adjustment",   module: "Transactions",       detailsTitle: "Manual adjustment — Price correction",              amount: "₹3,256.00",  status: "Success",  joined: "31 May 2024", time: "09:10:28 AM" },
  { id: "TXN-2024-00117", name: "Priya Sharma", avatar: "PS", avatarBg: "bg-pink-500",    role: "Finance Manager", type: "Tax",          module: "Tax Management",     detailsTitle: "GST payment — GSTIN: 29ABCDE1234F1Z5",              amount: "₹8,900.00",  status: "Success",  joined: "31 May 2024", time: "08:55:46 AM" },
  { id: "TXN-2024-00116", name: "Rahul Kumar",  avatar: "RK", avatarBg: "bg-emerald-500", role: "Accountant",      type: "Payout",       module: "Payout Management",  detailsTitle: "Partner payout — Partner ID: PR-2024-0023",         amount: "₹8,900.00",  status: "Pending",  joined: "31 May 2024", time: "08:40:33 AM" },
];

// ─── FinanceTable: aapke Table.jsx ko in props ke saath call kar rahe hain ──
export default function FinanceOverviewTable() {
  return (
    <Table
      data={financeData}
      columns={financeColumns}
      filters={financeFilters}
      searchKeys={["id", "name", "detailsTitle"]}
      totalCount={12543}
    />
  );
}