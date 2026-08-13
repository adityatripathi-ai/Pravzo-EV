import React from "react";
import {
  FilePlus,
  ShieldCheck,
  MapPinned,
  Wrench,
  CheckCircle,
} from "lucide-react";

import ManagementWorkflow from "../components/ManagementWorkflow";

const steps = [
  {
    step: "1",
    title: "Register Vehicle",
    desc: "Add vehicle details and upload documents",
    icon: FilePlus,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
    numberBg: "bg-blue-500",
  },
  {
    step: "2",
    title: "Verify Documents",
    desc: "Validate RC, insurance and permits",
    icon: ShieldCheck,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
    numberBg: "bg-purple-500",
  },
  {
    step: "3",
    title: "Assign to Location",
    desc: "Deploy vehicle to a branch or service area",
    icon: MapPinned,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
    numberBg: "bg-orange-500",
  },
  {
    step: "4",
    title: "Maintenance Check",
    desc: "Perform pre-deployment inspection",
    icon: Wrench,
    iconBg: "bg-cyan-500/20",
    iconColor: "text-cyan-400",
    border: "border-cyan-500/30",
    numberBg: "bg-cyan-500",
  },
  {
    step: "5",
    title: "Vehicle Active",
    desc: "Vehicle is ready for operations and bookings",
    icon: CheckCircle,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
    numberBg: "bg-green-500",
  },
];

const VehiclesWorkflow = () => {
  return (
    <ManagementWorkflow
      title="Vehicle Workflow"
      steps={steps}
    />
  );
};

export default VehiclesWorkflow;