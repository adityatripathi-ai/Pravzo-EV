import StatesCards from "../components/StatesCards";
import {
  Wallet,
  Send,
  Clock3,
  Hourglass,
  XCircle,
} from "lucide-react";

const cards = [
  {
    title: "Total Payouts",
    value: "₹18,42,300",
    subtitle: "+14.6% from last month",
    icon: Wallet,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Completed Payouts",
    value: "₹16,85,450",
    subtitle: "+16.3% from last month",
    icon: Send,
    border: "border-blue-500/30",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Processing",
    value: "₹1,24,350",
    subtitle: "+8.7% from last month",
    icon: Clock3,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Pending",
    value: "₹32,500",
    subtitle: "-5.6% from last month",
    icon: Hourglass,
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    subtitleColor: "text-red-400",
  },
  {
    title: "Failed / Cancelled",
    value: "₹12,000",
    subtitle: "-12.4% from last month",
    icon: XCircle,
    border: "border-red-500/30",
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    subtitleColor: "text-red-400",
  },
];

const PayoutManagementCards = () => {
  return (
    <StatesCards
      cards={cards}
      title="Payout Management"
    />
  );
};

export default PayoutManagementCards;