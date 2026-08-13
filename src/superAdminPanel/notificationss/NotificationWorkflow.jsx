import React from "react";
import {
  Edit3,
  Users,
  Send,
  CheckCircle,
} from "lucide-react";

import ManagementWorkflow from "../components/ManagementWorkflow";

const steps = [
  {
    step: "1",
    title: "Create Notification",
    desc: "Compose notification content",
    icon: Edit3,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
    numberBg: "bg-blue-500",
  },
  {
    step: "2",
    title: "Select Audience",
    desc: "Choose recipients or groups",
    icon: Users,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
    numberBg: "bg-purple-500",
  },
  {
    step: "3",
    title: "Send Notification",
    desc: "Deliver via Push, SMS or Email",
    icon: Send,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
    numberBg: "bg-orange-500",
  },
  {
    step: "4",
    title: "Track Delivery",
    desc: "Monitor delivery and engagement",
    icon: CheckCircle,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
    numberBg: "bg-green-500",
  },
];

const NotificationWorkflow = () => {
  return (
    <ManagementWorkflow
      title="Notification Workflow"
      steps={steps}
    />
  );
};

export default NotificationWorkflow;