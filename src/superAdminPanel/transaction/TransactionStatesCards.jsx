import StatesCards from "../components/StatesCards";
import {
  ArrowRightLeft,
  IndianRupee,
  CheckCircle,
  XCircle,
  Receipt,
} from "lucide-react";

const cards = [
  {
    title: "Total Transactions",
    value: "12,543",
    subtitle: "↑ 14.6% from last month",
    icon: ArrowRightLeft,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Total Amount",
    value: "₹1,24,75,680",
    subtitle: "↑ 18.7% from last month",
    icon: IndianRupee,
    border: "border-blue-500/30",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Successful Transactions",
    value: "10,245",
    subtitle: "↑ 16.3% from last month",
    icon: CheckCircle,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Refunded / Failed",
    value: "2,298",
    subtitle: "↓ 5.4% from last month",
    icon: XCircle,
    border: "border-red-500/30",
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    subtitleColor: "text-red-400",
  },
  {
    title: "Avg. Transaction Value",
    value: "₹9,950.45",
    subtitle: "↑ 12.8% from last month",
    icon: Receipt,
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    subtitleColor: "text-green-400",
  },
];

export default function TransactionStatesCards() {
  return (
    <StatesCards
      cards={cards}
      title="Transactions"
    />
  );
}