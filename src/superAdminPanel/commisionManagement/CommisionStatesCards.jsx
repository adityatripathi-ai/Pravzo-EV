import React from "react";
import StatesCards from "../components/StatesCards";
import {
  Wallet,
  Clock3,
  BadgeCheck,
  Hourglass,
  Percent,
} from "lucide-react";

const cards = [
  {
    title: "Total Commission",
    value: "₹12,45,680",
    subtitle: "+16.8% from last month",
    icon: Wallet,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Pending Commission",
    value: "₹2,45,780",
    subtitle: "+8.5% from last month",
    icon: Clock3,
    border: "border-blue-500/30",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Paid Commission",
    value: "₹9,85,450",
    subtitle: "+19.3% from last month",
    icon: BadgeCheck,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Overdue Commission",
    value: "₹45,320",
    subtitle: "-5.6% from last month",
    icon: Hourglass,
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    subtitleColor: "text-red-400",
  },
  {
    title: "Average Commission Rate",
    value: "12.5%",
    subtitle: "+2.1% from last month",
    icon: Percent,
    border: "border-cyan-500/30",
    iconBg: "bg-cyan-500/20",
    iconColor: "text-cyan-400",
    subtitleColor: "text-green-400",
  },
];

const CommissionStatesCards = () => {
  return (
    <StatesCards
      cards={cards}
      title="Commission Management"
    />
  );
};

export default CommissionStatesCards;