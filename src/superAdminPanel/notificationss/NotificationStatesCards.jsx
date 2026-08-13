import StatesCards from "../components/StatesCards";
import {
  Bell,
  Send,
  Eye,
  Users,
  AlertTriangle,
} from "lucide-react";

const cards = [
  {
    title: "Total Notifications",
    value: "1,248",
    subtitle: "+15.8% from last month",
    icon: Bell,
    border: "border-blue-500/30",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Sent Notifications",
    value: "1,102",
    subtitle: "+14.3% from last month",
    icon: Send,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Delivery Rate",
    value: "98.6%",
    subtitle: "+2.1% from last month",
    icon: Eye,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Total Recipients",
    value: "1.85M",
    subtitle: "+18.7% from last month",
    icon: Users,
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Failed Deliveries",
    value: "18,542",
    subtitle: "-5.4% from last month",
    icon: AlertTriangle,
    border: "border-red-500/30",
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    subtitleColor: "text-red-400",
  },
];

const NotificationStatesCards = () => {
  return (
    <StatesCards
      cards={cards}
      title="Notifications"
    />
  );
};

export default NotificationStatesCards;