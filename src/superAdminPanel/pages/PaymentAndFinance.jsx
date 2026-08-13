import { useState } from "react";
import { NavLink } from "react-router-dom";
import AppLayout from "../components/AppLayout";
// import Footer from "./Foot";
// import NeedHelp from "./NeedHelp";
import bikeImg2 from "../../assets/BikeImg2.png";

import {Users,Bike,FileText,CheckCircle,UserCheck,CreditCard,CheckCircle2,Heart,CalendarDays,IndianRupee,Wallet,Building2,Gauge,Zap,BatteryCharging,MapPin,Calendar,Clock,Shield,RotateCcw,BadgeCheck,Info, Headphones,Wrench,ShieldCheck,X,
} from "lucide-react";

import PaymentFinanceCards from "../paymentAndFinance/PaymentFinanceCards";
import PaymentFinanceTable from "../paymentAndFinance/PaymentFinanceTable";
import PaymentFinanceWorkflow from "../paymentAndFinance/PaymentFinanceWorkflow";
import PaymentFinanceQuickAction from "../paymentAndFinance/PaymentFinanceQuickAction";
import PaymentFinanceTrends from "../paymentAndFinance/PaymentFinanceTrends";
import PaymentModeDistribution from "../paymentAndFinance/PaymentModeDistribution";
import FinanceSummary from "../paymentAndFinance/FinanceSummary";
import { div } from "framer-motion/client";












function AgreementSidePanel() {
  return (
    <div className=" h-max flex flex-col text-[16px] text-white">
     
 <PaymentFinanceTrends/>
 <PaymentModeDistribution/>
 <FinanceSummary/>
 <PaymentFinanceQuickAction/>
   
    </div>
  );
}




const PaymentAndFinance = () => {
  const [activeTab, setActiveTab] = useState("Agreement");
  const [agreed, setAgreed] = useState(false);

  return (
    <div>
    <AppLayout
      rightPanel={<AgreementSidePanel />}
      mobilePanelTitle="Booking Summary"
    >
    <div>

     <PaymentFinanceCards/>
     <PaymentFinanceTable/>
    </div>
     <PaymentFinanceWorkflow/>
    </AppLayout>
     </div>
  );
}


export default PaymentAndFinance;





