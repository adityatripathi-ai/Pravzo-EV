import React from "react";
import ManagementWorkflow from "../components/ManagementWorkflow";
import {
  Upload,
  FileCheck,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";

const steps = [
  {
    step: "1",
    title: "Upload Document",
    desc: "Upload RC, insurance, PUC and permits",
    icon: Upload,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
    numberBg: "bg-blue-500",
  },
  {
    step: "2",
    title: "Verify Documents",
    desc: "Validate document details and authenticity",
    icon: FileCheck,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
    numberBg: "bg-green-500",
  },
  {
    step: "3",
    title: "Approve & Activate",
    desc: "Approve documents for operational use",
    icon: ShieldCheck,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
    numberBg: "bg-purple-500",
  },
  {
    step: "4",
    title: "Track Expiry",
    desc: "Monitor renewals and expiring documents",
    icon: AlertTriangle,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
    numberBg: "bg-orange-500",
  },
];

const VehicleDocumentWorkflow = () => {
  return (
    <ManagementWorkflow
      steps={steps}
      title="Vehicle Document Workflow"
    />
  );
};

export default VehicleDocumentWorkflow;