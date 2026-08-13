import StatesCards from "../components/StatesCards";
import {
  ShieldCheck,
  FileText,
  CalendarClock,
  AlertTriangle,
  IndianRupee,
  BadgeAlert,
} from "lucide-react";

const cards = [
  {
    title: "Total Insured Vehicles",
    value: "1,142",
    subtitle: "+12.5% from last month",
    icon: ShieldCheck,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Active Policies",
    value: "1,025",
    subtitle: "+11.8% from last month",
    icon: FileText,
    border: "border-blue-500/30",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Expiring Soon",
    value: "87",
    subtitle: "-5.4% from last month",
    icon: CalendarClock,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-red-400",
  },
  {
    title: "Expired Policies",
    value: "30",
    subtitle: "-16.7% from last month",
    icon: AlertTriangle,
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    subtitleColor: "text-red-400",
  },
  {
    title: "Total Insurance Value",
    value: "₹12,68,45,200",
    subtitle: "+18.6% from last month",
    icon: IndianRupee,
    border: "border-cyan-500/30",
    iconBg: "bg-cyan-500/20",
    iconColor: "text-cyan-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Claims This Month",
    value: "24",
    subtitle: "+9.1% from last month",
    icon: BadgeAlert,
    border: "border-pink-500/30",
    iconBg: "bg-pink-500/20",
    iconColor: "text-pink-400",
    subtitleColor: "text-green-400",
  },
];

const InsuranceStatesCards = () => {
  return (
    <StatesCards
      cards={cards}
      title="Insurance"
    />
  );
};

export default InsuranceStatesCards;