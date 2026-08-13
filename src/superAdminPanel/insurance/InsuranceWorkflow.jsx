import React from "react";
import {
  ShieldCheck,
  FileText,
  CalendarClock,
  BadgeAlert,
  CheckCircle,
} from "lucide-react";

import ManagementWorkflow from "../components/ManagementWorkflow";

const steps = [
  {
    step: "1",
    title: "Policy Created",
    desc: "Insurance policy is issued for the vehicle",
    icon: ShieldCheck,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
    numberBg: "bg-green-500",
  },
  {
    step: "2",
    title: "Policy Verified",
    desc: "Documents and coverage details are validated",
    icon: FileText,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
    numberBg: "bg-blue-500",
  },
  {
    step: "3",
    title: "Renewal Tracking",
    desc: "Expiry dates monitored for timely renewals",
    icon: CalendarClock,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
    numberBg: "bg-purple-500",
  },
  {
    step: "4",
    title: "Claim Processing",
    desc: "Claims are reviewed and settlement is initiated",
    icon: BadgeAlert,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
    numberBg: "bg-orange-500",
  },
  {
    step: "5",
    title: "Coverage Active",
    desc: "Policy remains active and fully compliant",
    icon: CheckCircle,
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    border: "border-emerald-500/30",
    numberBg: "bg-emerald-500",
  },
];

const InsuranceWorkflow = () => {
  return (
    <ManagementWorkflow
      title="Insurance Management Workflow"
      steps={steps}
    />
  );
};

export default InsuranceWorkflow;