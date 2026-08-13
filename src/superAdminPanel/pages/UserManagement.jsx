import { useState } from "react";
import { NavLink } from "react-router-dom";
import AppLayout from "../components/AppLayout";
// import Footer from "./Foot";
// import NeedHelp from "./NeedHelp";
import bikeImg2 from "../../assets/BikeImg2.png";

import {
Users,
  Bike,
  FileText,
  CheckCircle,
  UserCheck,
  CreditCard,
  CheckCircle2,
  Heart,
  CalendarDays,
  IndianRupee,
  Wallet,
  Building2,
  Gauge,
  Zap,
  BatteryCharging,
  MapPin,
  Calendar,
  Clock,
  Shield,
  RotateCcw,
  BadgeCheck,
  Info,
   Headphones,
  Wrench,
  ShieldCheck,
  X,
} from "lucide-react";
import BranchStatsCards from "../userManagement/BranchStatesCards";
import UserTable from "../userManagement/UserTable";
import UserManagementWorkflow from "../userManagement/UserManagementWorkflow";
import UserOverview from "../userManagement/UserOverview";
import UserGrowth from "../userManagement/UserGrowth";
import UserRecentActivity from "../userManagement/UserRecentActivity";
import UserQuickActions from "../userManagement/UserQuickActions";






function AgreementSidePanel() {
  return (
    <div className="flex flex-col text-[16px] text-white">
     
 <UserOverview/>
 <UserGrowth/>
 <UserRecentActivity/>
 <UserQuickActions/>
    

      

      

      
    </div>
  );
}




const UserManagement = () => {
  const [activeTab, setActiveTab] = useState("Agreement");
  const [agreed, setAgreed] = useState(false);

  return (
    <AppLayout
      rightPanel={<AgreementSidePanel />}
      mobilePanelTitle="Booking Summary"
    >
    
     <BranchStatsCards/>
     <UserTable/>
     <UserManagementWorkflow/>














    </AppLayout>
  );
}


export default UserManagement;





