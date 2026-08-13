import React from "react";
import {
  Receipt,
  FileSearch,
  FileSpreadsheet,
  Landmark,
  CheckCircle,
} from "lucide-react";

import ManagementWorkflow from "../components/ManagementWorkflow";

const steps = [
  {
    step: "1",
    title: "Collect Tax",
    desc: "Collect tax through invoices (CGST, SGST, IGST, TDS)",
    icon: Receipt,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
    numberBg: "bg-green-500",
  },
  {
    step: "2",
    title: "Review & Reconcile",
    desc: "Review and reconcile collected tax records",
    icon: FileSearch,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
    numberBg: "bg-blue-500",
  },
  {
    step: "3",
    title: "File Returns",
    desc: "File GST returns and TDS returns",
    icon: FileSpreadsheet,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
    numberBg: "bg-purple-500",
  },
  {
    step: "4",
    title: "Payment",
    desc: "Make tax payment to government",
    icon: Landmark,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
    numberBg: "bg-orange-500",
  },
  {
    step: "5",
    title: "Completed",
    desc: "Returns filed and payment completed",
    icon: CheckCircle,
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    border: "border-emerald-500/30",
    numberBg: "bg-emerald-500",
  },
];

const TaxWorkflow = () => {
  return (
    <ManagementWorkflow
      title="Tax Management Workflow"
      steps={steps}
    />
  );
};

export default TaxWorkflow;