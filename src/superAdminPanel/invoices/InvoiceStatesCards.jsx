import React from "react";
import StatesCards from "../components/StatesCards";
import {
  FileText,
  CheckCircle2,
  Clock3,
  AlertCircle,
  Percent,
} from "lucide-react";

const cards = [
  {
    title: "Total Invoices",
    value: "₹24,75,680",
    subtitle: "+16.8% from last month",
    icon: FileText,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Paid Invoices",
    value: "₹18,42,300",
    subtitle: "+14.6% from last month",
    icon: CheckCircle2,
    border: "border-blue-500/30",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Pending Invoices",
    value: "₹4,85,230",
    subtitle: "+9.3% from last month",
    icon: Clock3,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Overdue Invoices",
    value: "₹1,28,150",
    subtitle: "-6.2% from last month",
    icon: AlertCircle,
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    subtitleColor: "text-red-400",
  },
  {
    title: "Average Due Days",
    value: "18 Days",
    subtitle: "-3 Days from last month",
    icon: Percent,
    border: "border-cyan-500/30",
    iconBg: "bg-cyan-500/20",
    iconColor: "text-cyan-400",
    subtitleColor: "text-green-400",
  },
];

const InvoiceStatesCards = () => {
  return (
    <StatesCards
      cards={cards}
      title="Invoicing"
    />
  );
};

export default InvoiceStatesCards;