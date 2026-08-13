import { useState } from "react";
import { NavLink } from "react-router-dom";
import AppLayout from "../components/AppLayout";
// import Footer from "./Foot";
// import NeedHelp from "./NeedHelp";
import bikeImg2 from "../../assets/BikeImg2.png";

import {Users,Bike,FileText,CheckCircle,UserCheck,CreditCard,CheckCircle2,Heart,CalendarDays,IndianRupee,Wallet,Building2,Gauge,Zap,BatteryCharging,MapPin,Calendar,Clock,Shield,RotateCcw,BadgeCheck,Info, Headphones,Wrench,ShieldCheck,X,
} from "lucide-react";

import BranchStatsCards from "../branchManagement/BranchStatesCards";
import UserTable from "../userManagement/UserTable";
import BranchManagementWorkflow from "../branchManagement/BranchManagement";
import BranchOverview from "../branchManagement/BranchOverview";
import UserGrowth from "../userManagement/UserGrowth";
import BranchRecentActivities from "../branchManagement/BranchRecentActivities";
import BranchQuickAction from "../branchManagement/BranchQuickAction";
import TopPerformingBranches from "../branchManagement/TopPerformingBranches";
import BranchTable from "../branchManagement/BranchTable";






function AgreementSidePanel() {
  return (
    <div className="flex flex-col text-[16px] text-white">
     
 <UserGrowth/>
 <BranchOverview/>
 <TopPerformingBranches/>
 <BranchQuickAction/>
    

      

      

      
    </div>
  );
}




const BranchManagement = () => {
  const [activeTab, setActiveTab] = useState("Agreement");
  const [agreed, setAgreed] = useState(false);

  return (
    <AppLayout
      rightPanel={<AgreementSidePanel />}
      mobilePanelTitle="Booking Summary"
    >
    
     <BranchStatsCards/>
     <BranchTable/>
     <BranchManagementWorkflow/>














    </AppLayout>
  );
}


export default BranchManagement;





