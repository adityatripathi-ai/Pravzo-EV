import { Users, ShieldCheck, UserX, Bike, UserPlus } from "lucide-react";
import RecentActivity from "../components/RecentActivity";

const activities = [
  {
    name: "Aditya Tripathi",
    action: "login",
    desc: "Aditya Tripathi login",
    time: "2 mins ago",
    icon: Users,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    avatar: "AT",
    avatarBg: "bg-blue-500",
  },
  {
    name: "Priya Sharma",
    action: "kyc",
    desc: "Priya Sharma submitted KYC",
    time: "10 mins ago",
    icon: ShieldCheck,
    iconBg: "bg-yellow-500/20",
    iconColor: "text-yellow-400",
    avatar: "PS",
    avatarBg: "bg-pink-500",
  },
  {
    name: "Amit Verma",
    action: "blocked",
    desc: "Amit Verma blocked by admin",
    time: "25 mins ago",
    icon: UserX,
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    avatar: "AV",
    avatarBg: "bg-red-500",
  },
  {
    name: "Rahul Kumar",
    action: "ride",
    desc: "Rahul Kumar completed ride",
    time: "35 mins ago",
    icon: Bike,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    avatar: "RK",
    avatarBg: "bg-orange-500",
  },
  {
    name: "Neha Gupta",
    action: "register",
    desc: "Neha Gupta registered",
    time: "1 hour ago",
    icon: UserPlus,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    avatar: "NG",
    avatarBg: "bg-purple-500",
  },
];

export default function UserRecentActivity() {
  return (
    <>
    <RecentActivity activities={activities}/>
    </>
  );
}