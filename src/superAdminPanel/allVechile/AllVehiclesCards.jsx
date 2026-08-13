import StatesCards from "../components/StatesCards";
import {
  Car,
  MapPin,
  Wrench,
  BatteryLow,
  ShieldAlert,
  FilePlus,
} from "lucide-react";

const cards = [
  {
    title: "Total Vehicles",
    value: "1,256",
    subtitle: "+12.5% from last month",
    icon: Car,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Active Vehicles",
    value: "982",
    subtitle: "+8.3% from last month",
    icon: MapPin,
    border: "border-blue-500/30",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "In Maintenance",
    value: "48",
    subtitle: "-4.2% from last month",
    icon: Wrench,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-red-400",
  },
  {
    title: "Low Battery",
    value: "76",
    subtitle: "+6.7% from last month",
    icon: BatteryLow,
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    subtitleColor: "text-red-400",
  },
  {
    title: "Out of Service",
    value: "150",
    subtitle: "-3.1% from last month",
    icon: ShieldAlert,
    border: "border-cyan-500/30",
    iconBg: "bg-cyan-500/20",
    iconColor: "text-cyan-400",
    subtitleColor: "text-red-400",
  },
  {
    title: "Registered This Month",
    value: "32",
    subtitle: "+10.8% from last month",
    icon: FilePlus,
    border: "border-indigo-500/30",
    iconBg: "bg-indigo-500/20",
    iconColor: "text-indigo-400",
    subtitleColor: "text-green-400",
  },
];

const AllVehiclesCards = () => {
  return (
    <StatesCards
      cards={cards}
      title="All Vehicles"
    />
  );
};

export default AllVehiclesCards;