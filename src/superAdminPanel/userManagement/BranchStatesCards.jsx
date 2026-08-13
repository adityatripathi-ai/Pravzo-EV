import {
  Users, UserCheck, Clock, UserX, UserPlus,
  Download, Plus, ChevronRight, Home
} from "lucide-react";
import StatesCards from "../components/StatesCards";
import { div } from "framer-motion/client";
import { LiaSdCardSolid } from "react-icons/lia";

const cards = [
  {
    title: "Total Users",
    value: "12,458",
    subtitle: "↑ 12.5% from last month",
    icon: Users,
    border: "border-indigo-500/30",
    iconBg: "bg-indigo-500/20",
    iconColor: "text-indigo-400",
    subtitleColor: "text-indigo-400",
  },
  {
    title: "Active Users",
    value: "9,857",
    subtitle: "↑ 8.2% from last month",
    icon: UserCheck,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Pending KYC",
    value: "1,245",
    subtitle: "↑ 5.3% from last month",
    icon: Clock,
    border: "border-yellow-500/30",
    iconBg: "bg-yellow-500/20",
    iconColor: "text-yellow-400",
    subtitleColor: "text-yellow-400",
  },
  {
    title: "Blocked Users",
    value: "356",
    subtitle: "↓ 2.1% from last month",
    icon: UserX,
    border: "border-red-500/30",
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    subtitleColor: "text-red-400",
  },
  {
    title: "New This Month",
    value: "1,024",
    subtitle: "↑ 15.6% from last month",
    icon: UserPlus,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-purple-400",
  },
];

export default function BranchStatesCards() {
  return (
    <>
    <StatesCards cards = {cards} title="User Management"/>
    </>
  );
}