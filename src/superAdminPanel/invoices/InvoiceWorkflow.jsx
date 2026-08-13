import React from "react";
import {
  FileText,
  Send,
  CreditCard,
  RefreshCcw,
  CheckCircle,
} from "lucide-react";

import ManagementWorkflow from "../components/ManagementWorkflow";

const steps = [
  {
    step: "1",
    title: "Create Invoice",
    desc: "Generate invoice for services or rentals",
    icon: FileText,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
    numberBg: "bg-green-500",
  },
  {
    step: "2",
    title: "Send to Partner",
    desc: "Send invoice to partner via email",
    icon: Send,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
    numberBg: "bg-blue-500",
  },
  {
    step: "3",
    title: "Partner Payment",
    desc: "Partner makes payment against invoice",
    icon: CreditCard,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
    numberBg: "bg-purple-500",
  },
  {
    step: "4",
    title: "Payment Reconciliation",
    desc: "Reconcile payment with invoice",
    icon: RefreshCcw,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
    numberBg: "bg-orange-500",
  },
  {
    step: "5",
    title: "Invoice Completed",
    desc: "Invoice marked as paid and completed",
    icon: CheckCircle,
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    border: "border-emerald-500/30",
    numberBg: "bg-emerald-500",
  },
];

const InvoiceWorkflow = () => {
  return (
    <ManagementWorkflow
      title="Invoice Workflow"
      steps={steps}
    />
  );
};

export default InvoiceWorkflow;