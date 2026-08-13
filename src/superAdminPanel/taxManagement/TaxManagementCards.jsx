import StatesCards from "../components/StatesCards";
import {
  Receipt,
  FileText,
  Landmark,
  BadgeIndianRupee,
  Percent,
} from "lucide-react";

const cards = [
  {
    title: "Total Tax Collected",
    value: "₹4,85,230",
    subtitle: "+16.8% from last month",
    icon: Receipt,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "CGST Collected",
    value: "₹1,21,308",
    subtitle: "+14.2% from last month",
    icon: FileText,
    border: "border-blue-500/30",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "SGST Collected",
    value: "₹1,21,308",
    subtitle: "+14.2% from last month",
    icon: Landmark,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "IGST Collected",
    value: "₹2,42,614",
    subtitle: "+19.6% from last month",
    icon: BadgeIndianRupee,
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "TDS Deducted",
    value: "₹45,670",
    subtitle: "-6.3% from last month",
    icon: Percent,
    border: "border-cyan-500/30",
    iconBg: "bg-cyan-500/20",
    iconColor: "text-cyan-400",
    subtitleColor: "text-red-400",
  },
];

const TaxManagementCards = () => {
  return (
    <StatesCards
      cards={cards}
      title="Tax Management"
    />
  );
};

export default TaxManagementCards;