import React from "react";
import {
  ClipboardList,
  CalendarDays,
  Wrench,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

import ManagementWorkflow from "../components/ManagementWorkflow";

const steps = [
  {
    step: "1",
    title: "Maintenance Requested",
    desc: "Service request is created for the vehicle",
    icon: ClipboardList,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
    numberBg: "bg-green-500",
  },
  {
    step: "2",
    title: "Maintenance Scheduled",
    desc: "Date, priority, and mechanic are assigned",
    icon: CalendarDays,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
    numberBg: "bg-blue-500",
  },
  {
    step: "3",
    title: "Service In Progress",
    desc: "Inspection, repairs, and replacements are performed",
    icon: Wrench,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
    numberBg: "bg-purple-500",
  },
  {
    step: "4",
    title: "Maintenance Completed",
    desc: "Work is verified and maintenance costs are recorded",
    icon: CheckCircle2,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
    numberBg: "bg-orange-500",
  },
  {
    step: "5",
    title: "Vehicle Ready",
    desc: "Vehicle is returned to active and safe operation",
    icon: ShieldCheck,
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    border: "border-emerald-500/30",
    numberBg: "bg-emerald-500",
  },
];

const MaintenanceWorkflow = () => {
  return (
    <ManagementWorkflow
      title="Maintenance Management Workflow"
      steps={steps}
    />
  );
};

export default MaintenanceWorkflow;