import StatesCards from "../components/StatesCards";
import {
  Settings,
  ShieldCheck,
  Database,
  Server,
  Users,
} from "lucide-react";


const systemCards = [
  {
    title: "System Status",
    value: "Healthy",
    subtitle: "All systems operational",
    icon: Settings,
    border: "border-blue-500/30",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Security Status",
    value: "Secure",
    subtitle: "No threats detected",
    icon: ShieldCheck,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Database Status",
    value: "Optimized",
    subtitle: "Performance excellent",
    icon: Database,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-purple-400",
  },
  {
    title: "Server Uptime",
    value: "99.98%",
    subtitle: "Last 30 days",
    icon: Server,
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    subtitleColor: "text-orange-400",
  },
  {
    title: "Active Sessions",
    value: "156",
    subtitle: "Online right now",
    icon: Users,
    border: "border-teal-500/30",
    iconBg: "bg-teal-500/20",
    iconColor: "text-teal-400",
    subtitleColor: "text-teal-400",
  },
];



export default function SystemStatesCards() {
  return (
    <>
      <StatesCards
        cards={systemCards}
        title="System Settings"
      />
    </>
  );
}