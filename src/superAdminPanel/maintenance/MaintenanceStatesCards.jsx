import StatesCards from "../components/StatesCards";
import {
  Wrench,
  CalendarDays,
  LoaderCircle,
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from "lucide-react";

const cards = [
  {
    title: "Total Maintenance",
    value: "632",
    subtitle: "+9.3% from last month",
    icon: Wrench,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Scheduled",
    value: "208",
    subtitle: "+15.8% from last month",
    icon: CalendarDays,
    border: "border-blue-500/30",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "In Progress",
    value: "86",
    subtitle: "+6.1% from last month",
    icon: LoaderCircle,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Completed",
    value: "298",
    subtitle: "+11.7% from last month",
    icon: CheckCircle2,
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Overdue",
    value: "42",
    subtitle: "-2.3% from last month",
    icon: AlertTriangle,
    border: "border-red-500/30",
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    subtitleColor: "text-red-400",
  },
  {
    title: "Cancelled",
    value: "16",
    subtitle: "-11.1% from last month",
    icon: XCircle,
    border: "border-cyan-500/30",
    iconBg: "bg-cyan-500/20",
    iconColor: "text-cyan-400",
    subtitleColor: "text-red-400",
  },
];

const MaintenanceStatesCards = () => {
  return (
    <StatesCards
      cards={cards}
      title="Maintenance"
    />
  );
};

export default MaintenanceStatesCards;