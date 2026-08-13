import {
  Users, ShieldCheck, UserCog, Activity, ArrowRight
} from "lucide-react";
import ManagementWorkflow from "../components/ManagementWorkflow";
import { GrSteps } from "react-icons/gr";

const steps = [
  {
    step: "1",
    title: "Manage Users",
    desc: "View, add & manage users",
    icon: Users,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
    numberBg: "bg-blue-500",
  },
  {
    step: "2",
    title: "KYC Verification",
    desc: "Verify identity documents",
    icon: ShieldCheck,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
    numberBg: "bg-green-500",
  },
  {
    step: "3",
    title: "Role Assignment",
    desc: "Assign roles & permissions",
    icon: UserCog,
    iconBg: "bg-yellow-500/20",
    iconColor: "text-yellow-400",
    border: "border-yellow-500/30",
    numberBg: "bg-yellow-500",
  },
  {
    step: "4",
    title: "Activity Monitoring",
    desc: "Track logins & activities",
    icon: Activity,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
    numberBg: "bg-purple-500",
  },
];

export default function UserManagementWorkflow() {
  return (
   <>
   <ManagementWorkflow title="User Management WorkFlow" steps={steps} />
   </>
  );
}