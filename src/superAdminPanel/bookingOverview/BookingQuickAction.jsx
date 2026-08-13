import React from "react";
import QuickActions from "../components/QuickAction";
import {
  Plus,
  CalendarDays,
  FileText,
  Download,
} from "lucide-react";

const actions = [
  {
    label: "New Booking",
    icon: Plus,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
  },
  {
    label: "All Bookings",
    icon: FileText,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
  },
  {
    label: "Booking Calendar",
    icon: CalendarDays,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
  },
  {
    label: "Export Report",
    icon: Download,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
  },
];

const BookingQuickAction = () => {
  return (
    <div>
      <QuickActions actions={actions} />
    </div>
  );
};

export default BookingQuickAction;