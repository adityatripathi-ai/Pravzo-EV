import React from "react";
import {
  CreditCard,
  ShieldCheck,
  Wallet,
  Send,
  CheckCircle,
} from "lucide-react";

import ManagementWorkflow from "../components/ManagementWorkflow";

const steps = [
  {
    step: "1",
    title: "Payment Received",
    desc: "User makes payment",
    icon: CreditCard,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
    numberBg: "bg-green-500",
  },
  {
    step: "2",
    title: "Verify Payment",
    desc: "Validate & confirm payment",
    icon: ShieldCheck,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
    numberBg: "bg-blue-500",
  },
  {
    step: "3",
    title: "Allocate Funds",
    desc: "Allocate to respective accounts",
    icon: Wallet,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
    numberBg: "bg-purple-500",
  },
  {
    step: "4",
    title: "Process Payouts",
    desc: "Transfer to partners/admins",
    icon: Send,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
    numberBg: "bg-orange-500",
  },
  // {
  //   step: "5",
  //   title: "Reconciliation",
  //   desc: "Match & reconcile records",
  //   icon: CheckCircle,
  //   iconBg: "bg-green-500/20",
  //   iconColor: "text-green-400",
  //   border: "border-green-500/30",
  //   numberBg: "bg-green-500",
  // },
];

const PaymentFinanceWorkflow = () => {
  return (
    <ManagementWorkflow
      title="Payment & Finance Workflow"
      steps={steps}
    />
  );
};

export default PaymentFinanceWorkflow;