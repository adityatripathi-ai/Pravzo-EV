import React from "react";
import {
  UserCheck,
  FileText,
  Database,
  Search,
  ClipboardCheck,
} from "lucide-react";

import ManagementWorkflow from "../components/ManagementWorkflow";

const steps = [
  {
    step: "1",
    title: "Action Performed",
    desc: "User performs an action",
    icon: UserCheck,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
    numberBg: "bg-green-500",
  },
  {
    step: "2",
    title: "Log Captured",
    desc: "System captures the activity",
    icon: FileText,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
    numberBg: "bg-blue-500",
  },
  {
    step: "3",
    title: "Stored Securely",
    desc: "Log is stored in secure database",
    icon: Database,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
    numberBg: "bg-purple-500",
  },
  {
    step: "4",
    title: "Analyzed",
    desc: "Logs are analyzed for insights & threats",
    icon: Search,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
    numberBg: "bg-orange-500",
  },
  {
    step: "5",
    title: "Review & Report",
    desc: "Logs reviewed & reports generated",
    icon: ClipboardCheck,
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    border: "border-emerald-500/30",
    numberBg: "bg-emerald-500",
  },
];

const AuditLogWorkflow = () => {
  return (
    <ManagementWorkflow
      title="Audit Log Workflow"
      steps={steps}
    />
  );
};

export default AuditLogWorkflow;