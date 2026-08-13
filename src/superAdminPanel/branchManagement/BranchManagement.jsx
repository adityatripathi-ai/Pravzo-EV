import React from 'react'
import {
  Users, ShieldCheck, UserCog, Activity, ArrowRight
} from "lucide-react";
import ManagementWorkflow from '../components/ManagementWorkflow'
const steps = [
  {
    step: "1",
    title: "Add Branch",
    desc: "Create new branch",
    icon: Users,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
    numberBg: "bg-blue-500",
  },
  {
    step: "2",
    title: "Set Branch Details",
    desc: "Add adderess, contact, area",
    icon: ShieldCheck,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
    numberBg: "bg-green-500",
  },
  {
    step: "3",
    title: "Assign Branch Admin",
    desc: "Assign admin & staff",
    icon: UserCog,
    iconBg: "bg-yellow-500/20",
    iconColor: "text-yellow-400",
    border: "border-yellow-500/30",
    numberBg: "bg-yellow-500",
  },
  {
    step: "4",
    title: "Configuration Settings",
    desc: "Track growth & analytics",
    icon: Activity,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
    numberBg: "bg-purple-500",
  },
 
];

const BranchManagement = () => {
  return (
    <>
      <ManagementWorkflow title="Branch Management Workflow" steps={steps}/>
    </>
  )
}

export default BranchManagement
