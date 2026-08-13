import {
  Wallet,
  CheckCircle,
  ArrowUpRight,
  Clock3,
  IndianRupee,
} from "lucide-react";

import StatesCards from "../components/StatesCards";

const cards = [
  {
    title: "Total Revenue",
    value: "₹48,75,300",
    subtitle: "+12.5% from last month",
    icon: Wallet,
    border: "border-blue-500/30",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Total Collections",
    value: "₹46,32,150",
    subtitle: "+10.8% from last month",
    icon: CheckCircle,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Total Payouts",
    value: "₹28,45,600",
    subtitle: "+9.6% from last month",
    icon: ArrowUpRight,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-purple-400",
  },
  {
    title: "Pending Amount",
    value: "₹3,21,750",
    subtitle: "-4.3% from last month",
    icon: Clock3,
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    subtitleColor: "text-red-400",
  },
  {
    title: "Refunds",
    value: "₹67,800",
    subtitle: "-8.2% from last month",
    icon: IndianRupee,
    border: "border-red-500/30",
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    subtitleColor: "text-red-400",
  },
];

const PaymentFinanceCards = () => {
  return (
    <div>
      <StatesCards
        cards={cards}
        title="Payments & Finance"
      />
    </div>
  );
};

export default PaymentFinanceCards;