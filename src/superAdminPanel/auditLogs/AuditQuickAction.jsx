import React from "react";
import QuickActions from "../components/QuickAction";
import {
  Search,
  Download,
  Trash2,
  Settings,
} from "lucide-react";

const actions = [
  {
    label: "Search Logs",
    icon: Search,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
  },
  {
    label: "Export Logs",
    icon: Download,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
  },
  {
    label: "Clear Old Logs",
    icon: Trash2,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
  },
  {
    label: "Audit Settings",
    icon: Settings,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
  },
];

const AuditQuickAction = () => {
  return (
    <div>
      <QuickActions actions={actions} />
    </div>
  );
};

export default AuditQuickAction;