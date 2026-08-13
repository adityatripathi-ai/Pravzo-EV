import Table from "../components/Table";

// ─── Transaction Data (from image) ───────────────────────────────────────────
const transactions = [
  {
    id: "TXN12548", partnerId: "#PAY001",
    userName: "Aditya Tripathi", userPhone: "USR12548",
    avatar: "AT", avatarBg: "bg-indigo-500",
    type: "Collection", typeLabel: "Rental Payment",
    paymentMode: "UPI", paymentProvider: "Google Pay",
    date: "31 May 2024", time: "10:30 AM",
    amount: "₹ 245",
    status: "Completed",
    referenceId: "UPI3178923456",
  },
  {
    id: "TXN12547", partnerId: "#PAY002",
    userName: "Rahul Kumar", userPhone: "PRT1002",
    avatar: "RK", avatarBg: "bg-orange-500",
    type: "Payout", typeLabel: "Partner Payout",
    paymentMode: "Bank Transfer", paymentProvider: "HDFC Bank",
    date: "31 May 2024", time: "09:15 AM",
    amount: "₹ 3,250",
    status: "Completed",
    referenceId: "HDFC87364521",
  },
  {
    id: "TXN12546", partnerId: "#PAY003",
    userName: "Priya Sharma", userPhone: "USR12546",
    avatar: "PS", avatarBg: "bg-pink-500",
    type: "Collection", typeLabel: "Subscription",
    paymentMode: "Card", paymentProvider: "Visa •••• 4242",
    date: "31 May 2024", time: "08:40 AM",
    amount: "₹ 499",
    status: "Completed",
    referenceId: "VISA42425336",
  },
  {
    id: "TXN12545", partnerId: "#PAY004",
    userName: "Amit Verma", userPhone: "USR12545",
    avatar: "AV", avatarBg: "bg-green-500",
    type: "Refund", typeLabel: "Booking Refund",
    paymentMode: "UPI", paymentProvider: "PhonePe",
    date: "30 May 2024", time: "06:20 PM",
    amount: "₹ 150",
    status: "Refunded",
    referenceId: "UPI9823451376",
  },
  {
    id: "TXN12544", partnerId: "#PAY005",
    userName: "Vikram Singh", userPhone: "PRT1003",
    avatar: "VS", avatarBg: "bg-teal-500",
    type: "Payout", typeLabel: "Partner Payout",
    paymentMode: "Bank Transfer", paymentProvider: "ICICI Bank",
    date: "30 May 2024", time: "05:45 PM",
    amount: "₹ 4,800",
    status: "Completed",
    referenceId: "ICICI562378421",
  },
  {
    id: "TXN12543", partnerId: "#PAY006",
    userName: "Neha Gupta", userPhone: "USR12543",
    avatar: "NG", avatarBg: "bg-purple-500",
    type: "Collection", typeLabel: "Rental Payment",
    paymentMode: "UPI", paymentProvider: "Paytm",
    date: "30 May 2024", time: "04:30 PM",
    amount: "₹ 180",
    status: "Completed",
    referenceId: "UPI7622389451",
  },
  {
    id: "TXN12542", partnerId: "#PAY007",
    userName: "Sandeep Yadav", userPhone: "PRT1004",
    avatar: "SY", avatarBg: "bg-yellow-500",
    type: "Payout", typeLabel: "Partner Payout",
    paymentMode: "Bank Transfer", paymentProvider: "Axis Bank",
    date: "29 May 2024", time: "02:10 PM",
    amount: "₹ 2,950",
    status: "Processing",
    referenceId: "AXB672346512",
  },
  {
    id: "TXN12541", partnerId: "#PAY008",
    userName: "Mohit Agarwal", userPhone: "USR12541",
    avatar: "MA", avatarBg: "bg-orange-400",
    type: "Collection", typeLabel: "Subscription",
    paymentMode: "Card", paymentProvider: "Mastercard •••• 8888",
    date: "29 May 2024", time: "01:00 PM",
    amount: "₹ 699",
    status: "Completed",
    referenceId: "MC888234512",
  },
  {
    id: "TXN12541", partnerId: "#PAY008",
    userName: "Mohit Agarwal", userPhone: "USR12541",
    avatar: "MA", avatarBg: "bg-orange-400",
    type: "Collection", typeLabel: "Subscription",
    paymentMode: "Card", paymentProvider: "Mastercard •••• 8888",
    date: "29 May 2024", time: "01:00 PM",
    amount: "₹ 699",
    status: "Completed",
    referenceId: "MC888234512",
  },
  {
    id: "TXN12541", partnerId: "#PAY008",
    userName: "Mohit Agarwal", userPhone: "USR12541",
    avatar: "MA", avatarBg: "bg-orange-400",
    type: "Collection", typeLabel: "Subscription",
    paymentMode: "Card", paymentProvider: "Mastercard •••• 8888",
    date: "29 May 2024", time: "01:00 PM",
    amount: "₹ 699",
    status: "Completed",
    referenceId: "MC888234512",
  },
  {
    id: "TXN12541", partnerId: "#PAY008",
    userName: "Mohit Agarwal", userPhone: "USR12541",
    avatar: "MA", avatarBg: "bg-orange-400",
    type: "Collection", typeLabel: "Subscription",
    paymentMode: "Card", paymentProvider: "Mastercard •••• 8888",
    date: "29 May 2024", time: "01:00 PM",
    amount: "₹ 699",
    status: "Completed",
    referenceId: "MC888234512",
  },
  
  
];

// ─── Column config ────────────────────────────────────────────────────────────
const columns = [
  { key: "id",          label: "Transaction ID",  type: "transactionId"   },
  { key: "userName",    label: "User / Partner",  type: "userPartner"     },
  { key: "type",        label: "Type",            type: "txnType"         },
  { key: "paymentMode", label: "Payment Mode",    type: "paymentMode"     },
  { key: "date",        label: "Date & Time",     type: "bookingDateTime" },
  { key: "amount",      label: "Amount",          type: "amount"          },
  { key: "status",      label: "Status",          type: "status"          },
  { key: "referenceId", label: "Reference ID",    type: "referenceId"     },
  { key: "action",      label: "Action",          type: "financeActions"  },
];

// ─── Filter config ────────────────────────────────────────────────────────────
const filters = [
  {
    key: "status",
    label: "Status",
    options: ["All Status", "Completed", "Processing", "Refunded", "Failed"],
  },
  {
    key: "type",
    label: "Payment Mode",
    options: ["All Payment Modes", "Collection", "Payout", "Refund"],
  },
];

// ─── Component ────────────────────────────────────────────────────────────────
export default function PaymentFinanceTable() {
  return (
    <Table
      data={transactions}
      columns={columns}
      filters={filters}
      searchKeys={["id", "userName", "referenceId", "paymentMode"]}
      totalCount={8745}
    />
  );
}