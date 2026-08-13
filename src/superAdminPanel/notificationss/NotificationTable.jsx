import Table from "../components/Table";

// ─── Data ─────────────────────────────────────────────────────────────────────
const notifications = [
  {
    id: "N001",
    title: "New Feature Announcement",
    desc: "We are excited to introduce new dashboard...",
    type: "Announcement",
    iconBg: "bg-indigo-500",
    iconInitial: "📢",
    channels: "Push, SMS, Email",
    recipients: "1,25,430",
    recipientLabel: "Users",
    status: "Delivered",
    date: "31 May 2024",
    time: "10:30 AM",
  },
  {
    id: "N002",
    title: "Scheduled Maintenance",
    desc: "The system will be under maintenance on...",
    type: "System Alert",
    iconBg: "bg-orange-500",
    iconInitial: "⚠️",
    channels: "Push, Email",
    recipients: "85,620",
    recipientLabel: "Users",
    status: "Delivered",
    date: "30 May 2024",
    time: "09:15 AM",
  },
  {
    id: "N003",
    title: "Weekend Offer - 20% OFF",
    desc: "Get 20% off on all e-bike rentals this weekend!",
    type: "Promotion",
    iconBg: "bg-green-500",
    iconInitial: "🎁",
    channels: "Push, SMS, Email",
    recipients: "2,10,450",
    recipientLabel: "Users",
    status: "Delivered",
    date: "29 May 2024",
    time: "06:20 PM",
  },
  {
    id: "N004",
    title: "Ride Reminder",
    desc: "Don't forget to complete your active booking.",
    type: "Reminder",
    iconBg: "bg-blue-500",
    iconInitial: "🔔",
    channels: "Push, Email",
    recipients: "45,320",
    recipientLabel: "Users",
    status: "Delivered",
    date: "29 May 2024",
    time: "02:45 PM",
  },
  {
    id: "N005",
    title: "Payment Failed",
    desc: "Your payment of ₹245 failed. Please try again.",
    type: "System Alert",
    iconBg: "bg-red-500",
    iconInitial: "❗",
    channels: "Push, SMS, Email",
    recipients: "12,850",
    recipientLabel: "Users",
    status: "Failed",
    date: "28 May 2024",
    time: "11:30 AM",
  },
  {
    id: "N006",
    title: "Refer & Earn Bonus",
    desc: "You have earned a bonus for referring a friend!",
    type: "Promotion",
    iconBg: "bg-purple-500",
    iconInitial: "🎉",
    channels: "Push, SMS, Email",
    recipients: "32,150",
    recipientLabel: "Users",
    status: "Delivered",
    date: "27 May 2024",
    time: "05:10 PM",
  },
  {
    id: "N007",
    title: "Security Alert",
    desc: "New login detected from a new device.",
    type: "System Alert",
    iconBg: "bg-sky-500",
    iconInitial: "🛡️",
    channels: "Push, Email",
    recipients: "18,920",
    recipientLabel: "Users",
    status: "Delivered",
    date: "27 May 2024",
    time: "09:40 AM",
  },
  {
    id: "N008",
    title: "KYC Verification Reminder",
    desc: "Please complete your KYC verification.",
    type: "Reminder",
    iconBg: "bg-yellow-500",
    iconInitial: "📋",
    channels: "Push, SMS",
    recipients: "22,410",
    recipientLabel: "Users",
    status: "Pending",
    date: "26 May 2024",
    time: "03:20 PM",
  },
];

// ─── Column config ────────────────────────────────────────────────────────────
// Table.jsx ke RenderCell mein naye types add karne honge:
//   "notification" → title + desc with icon
//   "notifType"    → type badge (Announcement, System Alert, etc.)
//   "channels"     → channel icons row
//   "recipients"   → count + label (two-line)
//   "notifStatus"  → Delivered / Failed / Pending badge
const columns = [
  { key: "title",      label: "Notification",  type: "notification" },
  { key: "type",       label: "Type",          type: "notifType"    },
  { key: "channels",   label: "Channel",       type: "channels"     },
  { key: "recipients", label: "Recipients",    type: "recipients"   },
  { key: "status",     label: "Status",        type: "notifStatus"  },
  { key: "date",       label: "Sent On",       type: "dateTime"     },
  { key: "actions",     label: "Action",        type: "notifActions" },
];

// ─── Filter config ────────────────────────────────────────────────────────────
const filters = [
  {
    key: "type",
    label: "Type",
    options: ["All Types", "Announcement", "System Alert", "Promotion", "Reminder"],
  },
  {
    key: "status",
    label: "Status",
    options: ["All Status", "Delivered", "Failed", "Pending"],
  },
  {
    key: "channels",
    label: "Channel",
    options: ["All Channels", "Push, Email", "Push, SMS, Email", "Push, SMS"],
  },
];

// ─── Component ────────────────────────────────────────────────────────────────
export default function NotificationTable() {
  return (
    <Table
      data={notifications}
      columns={columns}
      filters={filters}
      searchKeys={["title", "desc"]}
      totalCount={1248}
    />
  );
}