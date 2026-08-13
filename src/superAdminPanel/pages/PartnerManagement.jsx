import { useState } from "react";
import { NavLink } from "react-router-dom";
import AppLayout from "../components/AppLayout";
// import Footer from "./Foot";
// import NeedHelp from "./NeedHelp";
import bikeImg2 from "../../assets/BikeImg2.png";

import {Users,Bike,FileText,CheckCircle,UserCheck,CreditCard,CheckCircle2,Heart,CalendarDays,IndianRupee,Wallet,Building2,Gauge,Zap,BatteryCharging,MapPin,Calendar,Clock,Shield,RotateCcw,BadgeCheck,Info, Headphones,Wrench,ShieldCheck,X,
} from "lucide-react";

import AdminStatesCards from "../adminManagement/AdminStatesCards";
import UserTable from "../userManagement/UserTable";
import BranchManagementWorkflow from "../branchManagement/BranchManagement";
import BranchOverview from "../branchManagement/BranchOverview";
import UserGrowth from "../userManagement/UserGrowth";
import BranchRecentActivities from "../branchManagement/BranchRecentActivities";
import BranchQuickAction from "../branchManagement/BranchQuickAction";
import TopPerformingBranches from "../branchManagement/TopPerformingBranches";
import BranchTable from "../branchManagement/BranchTable";
import AdminQuickAction from "../adminManagement/AdminQuickAction";
import AdminOverview from "../adminManagement/AdminOverview";
import TopPerformingAdmin from "../adminManagement/TopPerformingAdmin";
import AdminGrowth from "../adminManagement/AdminGrowth";
import AdminManagementWorkflow from "../adminManagement/AdminManagementWorkflow";
import AdminTable from "../adminManagement/AdminTable";
import PartnerStatesCards from "../partnerManagement.jsx/PartnerStatesCards";
import PartnerGrowth from "../partnerManagement.jsx/PartnerGrowth";
import PartnerOverview from "../partnerManagement.jsx/PartnerOverview";
import PartnerManagementWorkflow from "../partnerManagement.jsx/PartnerManagementWorkFlow";






function AgreementSidePanel() {
  return (
    <div className="flex flex-col text-[16px] text-white">
     
 <PartnerGrowth/>
 <PartnerOverview/>
 <TopPerformingAdmin/>
 <AdminQuickAction/>
    

      

      

      
    </div>
  );
}




const PartnerManagement = () => {
  const [activeTab, setActiveTab] = useState("Agreement");
  const [agreed, setAgreed] = useState(false);

  return (
    <AppLayout
      rightPanel={<AgreementSidePanel />}
      mobilePanelTitle="Booking Summary"
    >
    
     <PartnerStatesCards/>
     <AdminTable/>
     <PartnerManagementWorkflow/>














    </AppLayout>
  );
}


export default PartnerManagement;





