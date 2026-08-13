import { useState } from "react";
import { NavLink } from "react-router-dom";
import AppLayout from "../components/AppLayout";
// import Footer from "./Foot";
// import NeedHelp from "./NeedHelp";
import bikeImg2 from "../../assets/BikeImg2.png";

import {Users,Bike,FileText,CheckCircle,UserCheck,CreditCard,CheckCircle2,Heart,CalendarDays,IndianRupee,Wallet,Building2,Gauge,Zap,BatteryCharging,MapPin,Calendar,Clock,Shield,RotateCcw,BadgeCheck,Info, Headphones,Wrench,ShieldCheck,X,
} from "lucide-react";


import UserTable from "../userManagement/UserTable";

import BranchOverview from "../branchManagement/BranchOverview";
import UserGrowth from "../userManagement/UserGrowth";
import BranchRecentActivities from "../branchManagement/BranchRecentActivities";
import BranchTable from "../branchManagement/BranchTable";
import BookingOverviewCards from "../bookingOverview/BookingOverviewCards";
import BookingWorkflow from "../bookingOverview/BookingWorkflow";
import BookingQuickAction from "../bookingOverview/BookingQuickAction";
import TopBookingTypes from "../bookingOverview/TopBookingTypes";
import BookingStatusOverview from "../bookingOverview/BookingStatusOverview";
import BookingTrends from "../bookingOverview/BookingTrends";
import BookingOverviewTable from "../bookingOverview/BookingTable";







function AgreementSidePanel() {
  return (
    <div className="flex flex-col text-[16px] text-white">
     
 <BookingTrends/>
 <BookingStatusOverview/>
 <TopBookingTypes/>
 <BookingQuickAction/>
    

      

      

      
    </div>
  );
}




const BookingOverview = () => {
  const [activeTab, setActiveTab] = useState("Agreement");
  const [agreed, setAgreed] = useState(false);

  return (
    <AppLayout
      rightPanel={<AgreementSidePanel />}
      mobilePanelTitle="Booking Summary"
    >
    
     <BookingOverviewCards/>
     <BookingOverviewTable/>
     <BookingWorkflow/>

    </AppLayout>
  );
}


export default BookingOverview;





