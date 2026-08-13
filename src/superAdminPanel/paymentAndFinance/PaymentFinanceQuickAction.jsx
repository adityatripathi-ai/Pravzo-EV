import React from "react";
import QuickActions from "../components/QuickAction";
import {
  Plus,
  IndianRupee,
  Send,
  Wallet,
  Download,
  BadgeCheck,
} from "lucide-react";

const actions = [
  {
    label: "Add Transaction",
    icon: Plus,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
  },
  {
    label: "Record Refund",
    icon: IndianRupee,
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    border: "border-red-500/30",
  },
  {
    label: "Process Payout",
    icon: Send,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
  },
  {
    label: "Settlements",
    icon: Wallet,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
  },
  {
    label: "Download Report",
    icon: Download,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
  },
  {
    label: "Reconcile Payments",
    icon: BadgeCheck,
    iconBg: "bg-cyan-500/20",
    iconColor: "text-cyan-400",
    border: "border-cyan-500/30",
  },
];

const PaymentFinanceQuickAction = () => {
  return (
    <div>
      <QuickActions actions={actions} />
    </div>
  );
};

export default PaymentFinanceQuickAction;