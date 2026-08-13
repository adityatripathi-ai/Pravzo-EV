import StatesCards from "../components/StatesCards";
import {
  Wallet,
  ArrowDownToLine,
  PieChart,
  ArrowLeftRight,
  Lock,
} from "lucide-react";

const cards = [
  {
    title: "Total Revenue",
    value: "₹24,75,680",
    subtitle: "+16.8% from last month",
    icon: Wallet,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Total Expenses",
    value: "₹6,45,320",
    subtitle: "-9.3% from last month",
    icon: ArrowDownToLine,
    border: "border-red-500/30",
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    subtitleColor: "text-red-400",
  },
  {
    title: "Net Profit",
    value: "₹18,30,360",
    subtitle: "+20.4% from last month",
    icon: PieChart,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Total Transactions",
    value: "12,543",
    subtitle: "+14.6% from last month",
    icon: ArrowLeftRight,
    border: "border-blue-500/30",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Pending Settlements",
    value: "₹2,45,780",
    subtitle: "-5.2% from last month",
    icon: Lock,
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    subtitleColor: "text-red-400",
  },
];

const FinanceOverviewCards = () => {
  return (
    <StatesCards
      cards={cards}
      title="Finance Overview"
    />
  );
};

export default FinanceOverviewCards;