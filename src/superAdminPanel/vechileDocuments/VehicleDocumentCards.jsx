import StatesCards from "../components/StatesCards";
import {
  FolderOpen,
  FileText,
  BadgeCheck,
  CalendarClock,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";

const cards = [
  {
    title: "Total Vehicles",
    value: "1,256",
    subtitle: "+12.5% from last month",
    icon: FolderOpen,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Total Documents",
    value: "6,248",
    subtitle: "+8.7% from last month",
    icon: FileText,
    border: "border-blue-500/30",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Valid Documents",
    value: "4,892",
    subtitle: "78.3% of total",
    icon: BadgeCheck,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Expiring Soon",
    value: "865",
    subtitle: "13.8% of total",
    icon: CalendarClock,
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    subtitleColor: "text-orange-400",
  },
  {
    title: "Expired Documents",
    value: "491",
    subtitle: "7.9% of total",
    icon: AlertTriangle,
    border: "border-red-500/30",
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    subtitleColor: "text-red-400",
  },
  {
    title: "Documents Due",
    value: "1,142",
    subtitle: "18.3% of total",
    icon: RefreshCw,
    border: "border-cyan-500/30",
    iconBg: "bg-cyan-500/20",
    iconColor: "text-cyan-400",
    subtitleColor: "text-green-400",
  },
];

const VehicleDocumentCards = () => {
  return (
    <StatesCards
      cards={cards}
      title="Vehicle Documents"
    />
  );
};

export default VehicleDocumentCards;