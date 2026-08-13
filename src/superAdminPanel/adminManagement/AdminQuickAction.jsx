import React from 'react'
import QuickActions from '../components/QuickAction'

import {
  UserPlus,
  ShieldCheck,
  KeyRound,
  Bell,
} from "lucide-react";

const actions = [
  {
    label: "Add Admin",
    icon: UserPlus,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
  },
  {
    label: "Roles & Permissions",
    icon: ShieldCheck,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
  },
  {
    label: "Access Control",
    icon: KeyRound,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
  },
  {
    label: "Send Alert",
    icon: Bell,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
  },
];



const AdminQuickAction = () => {
  return (
    <>
      <QuickActions actions={actions}/>
    </>
  )
}

export default AdminQuickAction
