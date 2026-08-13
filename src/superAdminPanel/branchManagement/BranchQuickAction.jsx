import React from 'react'
import QuickActions from '../components/QuickAction'
import {
  Plus,
  Settings,
  Upload,
  Download,
} from "lucide-react";

 const actions = [
  {
    label: "Add New Branch",
    icon: Plus,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    border: "border-green-500/30",
  },
  {
    label: "Branch Settings",
    icon: Settings,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    border: "border-purple-500/30",
  },
  {
    label: "Import Branches",
    icon: Upload,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
  },
  {
    label: "Export Branches",
    icon: Download,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    border: "border-blue-500/30",
  },
];

const BranchQuickAction = () => {
    console.log("Branch actions icon",actions.icon);
    
  return (
    <div>
      <QuickActions actions = {actions}/>
    </div>
  )
}

export default BranchQuickAction;
