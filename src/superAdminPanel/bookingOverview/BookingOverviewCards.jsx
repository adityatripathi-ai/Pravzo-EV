import {
  CalendarDays,
  CheckCircle,
  Clock3,
  XCircle,
  IndianRupee,
} from "lucide-react";

import StatesCards from "../components/StatesCards";

const cards = [
  {
    title: "Total Bookings",
    value: "8,745",
    subtitle: "+9.3% from last month",
    icon: CalendarDays,
    border: "border-blue-500/30",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Completed Bookings",
    value: "6,325",
    subtitle: "+11.2% from last month",
    icon: CheckCircle,
    border: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    subtitleColor: "text-green-400",
  },
  {
    title: "Ongoing Bookings",
    value: "1,245",
    subtitle: "+6.8% from last month",
    icon: Clock3,
    border: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    subtitleColor: "text-purple-400",
  },
  {
    title: "Cancelled Bookings",
    value: "1,175",
    subtitle: "-4.2% from last month",
    icon: XCircle,
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    subtitleColor: "text-red-400",
  },
  {
    title: "Total Revenue",
    value: "₹48,75,300",
    subtitle: "+12.5% from last month",
    icon: IndianRupee,
    border: "border-red-500/30",
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    subtitleColor: "text-green-400",
  },
];

const BookingOverviewCards = () => {
  return (
    <div>
      <StatesCards
        cards={cards}
        title="Booking Overview"
      />
    </div>
  );
};

export default BookingOverviewCards;