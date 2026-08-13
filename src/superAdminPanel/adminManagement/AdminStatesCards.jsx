import React from 'react'
import StatesCards from '../components/StatesCards'

import {
  ShieldCheck,
  UserCheck,
  UserCog,
  KeyRound,
  UserX,
} from "lucide-react";

const cards = [
  {
    title: "Total Admins",
    value: "48",
    subtitle: "+8% from last month",
    icon: ShieldCheck,
    border: "border-blue-500/30",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Active Admins",
    value: "42",
    subtitle: "+5% from last month",
    icon: UserCheck,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Role Managers",
    value: "12",
    subtitle: "+2% from last month",
    icon: UserCog,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-purple-400",
  },
  {
    title: "Permissions Assigned",
    value: "156",
    subtitle: "+12% from last month",
    icon: KeyRound,
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    subtitleColor: "text-orange-400",
  },
  {
    title: "Suspended Admins",
    value: "6",
    subtitle: "-1% from last month",
    icon: UserX,
    border: "border-red-500/30",
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    subtitleColor: "text-red-400",
  },
];



const AdminStatesCards = () => {
  return (
    <>
      <StatesCards cards={cards} title={"Admin Management"}/>
    </>
  )
}

export default AdminStatesCards;
