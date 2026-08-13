import RecentActivity from "../components/RecentActivity";


import {
  Send,
  AlertTriangle,
  BadgePercent,
  CreditCard,
  ShieldAlert,
} from "lucide-react";

const activities = [
  {
    name: "New Feature Announcement",
    action: "announcement",
    desc: "Sent to 125,430 users",
    time: "10:30 AM",
    icon: Send,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    avatar: "NF",
    avatarBg: "bg-green-500",
  },
  {
    name: "Scheduled Maintenance Alert",
    action: "alert",
    desc: "Sent to 85,620 users",
    time: "09:15 AM",
    icon: AlertTriangle,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    avatar: "SM",
    avatarBg: "bg-orange-500",
  },
  {
    name: "Weekend Offer - 20% OFF",
    action: "promotion",
    desc: "Sent to 210,450 users",
    time: "Yesterday",
    icon: BadgePercent,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    avatar: "WO",
    avatarBg: "bg-emerald-500",
  },
  {
    name: "Payment Failed Alert",
    action: "failed",
    desc: "Failed for 18,542 users",
    time: "28 May, 11:30 AM",
    icon: CreditCard,
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    avatar: "PF",
    avatarBg: "bg-red-500",
  },
  {
    name: "Security Alert",
    action: "security",
    desc: "Sent to 18,920 users",
    time: "27 May, 09:40 AM",
    icon: ShieldAlert,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    avatar: "SA",
    avatarBg: "bg-blue-500",
  },
];

export default function NotificationRecentActivity() {
  return (
    <>
      <RecentActivity activities={activities} />
    </>
  );
}