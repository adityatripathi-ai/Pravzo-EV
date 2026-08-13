import React from 'react'
import ManagementWorkflow from '../components/ManagementWorkflow'
import {
  UserPlus,
  UserCog,
  ShieldCheck,
  Activity,
} from "lucide-react";

const steps = [
  {
    step: "1",
    title: "Add Admin",
    desc: "Create new admin account",
    icon: UserPlus,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
    numberBg: "bg-green-500",
  },
  {
    step: "2",
    title: "Assign Role",
    desc: "Assign role & department",
    icon: UserCog,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
    numberBg: "bg-blue-500",
  },
  {
    step: "3",
    title: "Set Permissions",
    desc: "Configure access rights",
    icon: ShieldCheck,
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    border: "border-emerald-500/30",
    numberBg: "bg-emerald-500",
  },
  {
    step: "4",
    title: "Monitor Activity",
    desc: "Track login & actions",
    icon: Activity,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
    numberBg: "bg-purple-500",
  },
 
];

const PartnerManagementWorkflow = () => {
  return (
    <>
      <ManagementWorkflow steps={steps} title="Partner Management WorkFlow" />
    </>
  )
}

export default PartnerManagementWorkflow
