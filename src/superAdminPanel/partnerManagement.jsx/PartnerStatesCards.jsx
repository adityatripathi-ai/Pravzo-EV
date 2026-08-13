import React from "react";
import StatesCards from "../components/StatesCards";

import {
  Users,
  UserCheck,
  Bike,
  IndianRupee,
  UserX,
} from "lucide-react";

const cards = [
  {
    title: "Total Partners",
    value: "375",
    subtitle: "+12% from last month",
    icon: Users,
    border: "border-blue-500/30",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Active Partners",
    value: "312",
    subtitle: "+9.3% from last month",
    icon: UserCheck,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Total Vehicles",
    value: "1,248",
    subtitle: "+15.6% from last month",
    icon: Bike,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-purple-400",
  },
  {
    title: "Total Earnings",
    value: "₹48,75,300",
    subtitle: "+18.7% from last month",
    icon: IndianRupee,
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Inactive Partners",
    value: "63",
    subtitle: "-6% from last month",
    icon: UserX,
    border: "border-red-500/30",
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    subtitleColor: "text-red-400",
  },
];

const PartnerStatesCards = () => {
  return (
    <StatesCards
      cards={cards}
      title="Partner Management"
    />
  );
};

export default PartnerStatesCards;