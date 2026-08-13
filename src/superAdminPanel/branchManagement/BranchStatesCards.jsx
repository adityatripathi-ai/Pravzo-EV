import {
  Building2,
  CheckCircle,
  IndianRupee,
  CalendarDays,
  UserCog,
} from "lucide-react";

import StatesCards from "../components/StatesCards";

 const cards = [
  {
    title: "Total Branches",
    value: "24",
    subtitle: "+4 from last month",
    icon: Building2,
    border: "border-blue-500/30",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Active Branches",
    value: "20",
    subtitle: "+3 from last month",
    icon: CheckCircle,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Total Revenue",
    value: "₹48,75,300",
    subtitle: "+12.5% from last month",
    icon: IndianRupee,
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Total Bookings",
    value: "8,745",
    subtitle: "+9.3% from last month",
    icon: CalendarDays,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Total Admins",
    value: "48",
    subtitle: "+2 from last month",
    icon: UserCog,
    border: "border-red-500/30",
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    subtitleColor: "text-red-400",
  },
];


import React from 'react'

const BranchStatesCards = () => {
  return (
    <div>
      <StatesCards cards ={cards} title="Branch Management"/>
    </div>
  )
}

export default BranchStatesCards
