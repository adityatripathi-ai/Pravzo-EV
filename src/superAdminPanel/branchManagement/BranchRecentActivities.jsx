import React from 'react'
import RecentActivity from '../components/RecentActivity'
import {
  Building2,
  UserCheck,
  IndianRupee,
  AlertTriangle,
  CalendarDays,
} from "lucide-react";



const activities = [
  {
    name: "Lucknow Central",
    action: "branch_created",
    desc: "New branch created successfully",
    time: "15 mins ago",
    icon: Building2,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    avatar: "LC",
    avatarBg: "bg-green-500",
  },
  {
    name: "Kanpur Branch",
    action: "manager_assigned",
    desc: "New branch manager assigned",
    time: "45 mins ago",
    icon: UserCheck,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    avatar: "KB",
    avatarBg: "bg-blue-500",
  },
  {
    name: "Delhi Branch",
    action: "revenue_update",
    desc: "Revenue crossed ₹10 Lakh milestone",
    time: "2 hours ago",
    icon: IndianRupee,
    iconBg: "bg-yellow-500/20",
    iconColor: "text-yellow-400",
    avatar: "DB",
    avatarBg: "bg-yellow-500",
  },
  {
    name: "Mumbai Branch",
    action: "booking_record",
    desc: "Completed 500 bookings this month",
    time: "4 hours ago",
    icon: CalendarDays,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    avatar: "MB",
    avatarBg: "bg-purple-500",
  },
  {
    name: "Noida Branch",
    action: "status_changed",
    desc: "Branch marked inactive by admin",
    time: "1 day ago",
    icon: AlertTriangle,
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    avatar: "NB",
    avatarBg: "bg-red-500",
  },
];

const BranchRecentActivities = () => {
    console.log(
  "Branch Activities:",
  activities.map(item => item.name)
);
  return (
    <>
      <RecentActivity activities={activities}/>
    </>
  )
}

export default BranchRecentActivities
