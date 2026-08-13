import { UserPlus, Download, ShieldCheck, Bell } from "lucide-react";
import QuickActions from "../components/QuickAction";
const actions = [
  {
    label: "Add New User",
    icon: UserPlus,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
  },
  {
    label: "Bulk Import",
    icon: Download,
    iconBg: "bg-indigo-500/20",
    iconColor: "text-indigo-400",
    border: "border-indigo-500/30",
  },
  {
    label: "KYC Verification",
    icon: ShieldCheck,
    iconBg: "bg-yellow-500/20",
    iconColor: "text-yellow-400",
    border: "border-yellow-500/30",
  },
  {
    label: "Send Notification",
    icon: Bell,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
  },
];

export default function UserQuickActions() {
  return (
    <>
    <QuickActions actions={actions}/>
    </>
  );
}

