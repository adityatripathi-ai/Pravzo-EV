import React from "react";
import {
  CalendarPlus,
  CheckCircle,
  Bike,
  MapPinned,
  BadgeCheck,
} from "lucide-react";

import ManagementWorkflow from "../components/ManagementWorkflow";

const steps = [
  {
    step: "1",
    title: "Create Booking",
    desc: "Add new booking",
    icon: CalendarPlus,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
    numberBg: "bg-green-500",
  },
  {
    step: "2",
    title: "Verify Details",
    desc: "Check user & vehicle",
    icon: CheckCircle,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
    numberBg: "bg-blue-500",
  },
  {
    step: "3",
    title: "Assign Vehicle",
    desc: "Allocate e-bike",
    icon: Bike,
    iconBg: "bg-yellow-500/20",
    iconColor: "text-yellow-400",
    border: "border-yellow-500/30",
    numberBg: "bg-yellow-500",
  },
  {
    step: "4",
    title: "Track Booking",
    desc: "Monitor in real-time",
    icon: MapPinned,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
    numberBg: "bg-purple-500",
  },
  // {
  //   step: "5",
  //   title: "Complete Booking",
  //   desc: "Finish & collect payment",
  //   icon: BadgeCheck,
  //   iconBg: "bg-green-500/20",
  //   iconColor: "text-green-400",
  //   border: "border-green-500/30",
  //   numberBg: "bg-green-500",
  // },
];

const BookingWorkflow = () => {
  return (
    <ManagementWorkflow
      title="Booking Management Workflow"
      steps={steps}
    />
  );
};

export default BookingWorkflow;