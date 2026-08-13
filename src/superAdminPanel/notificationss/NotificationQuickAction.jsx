import React from "react";
import QuickActions from "../components/QuickAction";
import {
  Bell,
  Send,
  CalendarDays,
  Download,
} from "lucide-react";

const actions = [
  {
    label: "Create Notification",
    icon: Bell,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
  },
  {
    label: "Send Broadcast",
    icon: Send,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
  },
  {
    label: "Schedule Notification",
    icon: CalendarDays,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
  },
  {
    label: "Export Report",
    icon: Download,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
  },
];

const NotificationQuickAction = () => {
  return (
    <div>
      <QuickActions actions={actions} />
    </div>
  );
};

export default NotificationQuickAction;