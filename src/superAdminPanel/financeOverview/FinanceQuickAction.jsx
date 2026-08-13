import React from "react";
import QuickActions from "../components/QuickAction";
import {
  Plus,
  ArrowUpRight,
  Receipt,
  Download,
} from "lucide-react";

const actions = [
  {
    label: "Add Revenue",
    icon: Plus,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
  },
  {
    label: "Record Expense",
    icon: ArrowUpRight,
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    border: "border-red-500/30",
  },
  {
    label: "Generate Invoice",
    icon: Receipt,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
  },
  {
    label: "Export Report",
    icon: Download,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
  },
];

const FinanceQuickAction = () => {
  return (
    <div>
      <QuickActions actions={actions} />
    </div>
  );
};

export default FinanceQuickAction;