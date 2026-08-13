import React from "react";
import ManagementWorkflow from "../components/ManagementWorkflow";
import {
  Bike,
  MapPin,
  BatteryCharging,
  Wrench,
  CheckCircle,
} from "lucide-react";


const steps = [
  {
    step: "1",
    title: "Vehicle Registration",
    desc: "Add vehicle to the fleet management system",
    icon: Bike,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
    numberBg: "bg-green-500",
  },
  {
    step: "2",
    title: "Vehicle Deployment",
    desc: "Assign vehicle to a branch or service area",
    icon: MapPin,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
    numberBg: "bg-blue-500",
  },
  {
    step: "3",
    title: "Operational Monitoring",
    desc: "Track location, battery and vehicle status",
    icon: BatteryCharging,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
    numberBg: "bg-purple-500",
  },
  {
    step: "4",
    title: "Maintenance Management",
    desc: "Schedule and perform vehicle maintenance",
    icon: Wrench,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
    numberBg: "bg-orange-500",
  },
  {
    step: "5",
    title: "Fleet Ready",
    desc: "Vehicle is active and available for operations",
    icon: CheckCircle,
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    border: "border-emerald-500/30",
    numberBg: "bg-emerald-500",
  },
];

const FleetWorkflow = () => {
  return (
    <ManagementWorkflow
      title="Fleet Management Workflow"
      steps={steps}
    />
  );
};

export default FleetWorkflow;