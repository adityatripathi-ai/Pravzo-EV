import StatesCards from "../components/StatesCards";
import {
  ClipboardList,
  UserCog,
  Shield,
  Database,
  AlertTriangle,
} from "lucide-react";

const cards = [
  {
    title: "Total Logs",
    value: "125,430",
    subtitle: "+18.6% from last month",
    icon: ClipboardList,
    border: "border-blue-500/30",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "User Actions",
    value: "98,246",
    subtitle: "+16.2% from last month",
    icon: UserCog,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "System Events",
    value: "18,542",
    subtitle: "+21.4% from last month",
    icon: Shield,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Data Changes",
    value: "7,854",
    subtitle: "+12.8% from last month",
    icon: Database,
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Security Events",
    value: "788",
    subtitle: "-5.2% from last month",
    icon: AlertTriangle,
    border: "border-red-500/30",
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    subtitleColor: "text-red-400",
  },
];

const AuditLogsCards = () => {
  return (
    <StatesCards
      cards={cards}
      title="Audit Logs"
    />
  );
};

export default AuditLogsCards;