import RecentActivity from "../components/RecentActivity";

import {
  LogIn,
  Building2,
  CreditCard,
  ShieldAlert,
  FileSpreadsheet,
} from "lucide-react";

const activities = [
  {
    name: "Amit Verma",
    action: "login",
    desc: "User logged in successfully",
    time: "10:30 AM",
    icon: LogIn,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    avatar: "AV",
    avatarBg: "bg-green-500",
  },
  {
    name: "Priya Sharma",
    action: "branch update",
    desc: "Updated Delhi Central Branch details",
    time: "10:15 AM",
    icon: Building2,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    avatar: "PS",
    avatarBg: "bg-blue-500",
  },
  {
    name: "Rahul Kumar",
    action: "payment",
    desc: "Created payment of ₹3,250 via UPI",
    time: "10:05 AM",
    icon: CreditCard,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    avatar: "RK",
    avatarBg: "bg-purple-500",
  },
  {
    name: "Security System",
    action: "security alert",
    desc: "Multiple failed login attempts detected",
    time: "09:05 AM",
    icon: ShieldAlert,
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    avatar: "SS",
    avatarBg: "bg-red-500",
  },
  {
    name: "Priya Sharma",
    action: "report export",
    desc: "Exported Branch Performance Report",
    time: "08:55 AM",
    icon: FileSpreadsheet,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    avatar: "PS",
    avatarBg: "bg-orange-500",
  },
];

export default function AuditRecentActivity() {
  return (
    <RecentActivity activities={activities} />
  );
}