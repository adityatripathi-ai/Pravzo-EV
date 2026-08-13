import React from "react";
import {
  Wallet,
  CreditCard,
  Receipt,
  BarChart3,
  CheckCircle,
} from "lucide-react";

import ManagementWorkflow from "../components/ManagementWorkflow";

const steps = [
  {
    step: "1",
    title: "Revenue Generated",
    desc: "Payments received from customers",
    icon: Wallet,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
    numberBg: "bg-green-500",
  },
  {
    step: "2",
    title: "Transaction Processed",
    desc: "Payment is verified and recorded",
    icon: CreditCard,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
    numberBg: "bg-blue-500",
  },
  {
    step: "3",
    title: "Invoice Generated",
    desc: "Invoice and financial records created",
    icon: Receipt,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
    numberBg: "bg-purple-500",
  },
  {
    step: "4",
    title: "Financial Analysis",
    desc: "Revenue, expenses & profits analyzed",
    icon: BarChart3,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
    numberBg: "bg-orange-500",
  },
  {
    step: "5",
    title: "Settlement Complete",
    desc: "Reports generated and payouts settled",
    icon: CheckCircle,
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    border: "border-emerald-500/30",
    numberBg: "bg-emerald-500",
  },
];

const FinanceOverviewWorkflow = () => {
  return (
    <ManagementWorkflow
      title="Finance Overview Workflow"
      steps={steps}
    />
  );
};

export default FinanceOverviewWorkflow;