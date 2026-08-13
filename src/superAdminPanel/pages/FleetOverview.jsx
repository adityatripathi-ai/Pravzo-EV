import { useState } from "react";
import heroImg from "../../assets/BikeImg2.png";
import AppShell from "../components/AppShell";
import Footer from "../components/Footer";

import bikeImg1 from "../../assets/bike.jpg";
import bikeImg2 from "../../assets/BikeImg2.png";
import {Home,
  Calendar,
  Users,
  ChevronDown,
  MoreVertical,
  CalendarDays,
  IndianRupee,
  Bike,
  Wallet,
  Building2,
  FileText,
  FileSignature,
  ShieldAlert,
  Wrench,
  BatteryCharging,
  Pill,
  Phone,
  CreditCard,
  User,
  Settings,
  Search,
  MapPin,
  Crosshair,
  Gift,
} from "lucide-react";
import BookingOverview from "../dashboard/BookingOverview";
import RevenueOverview from "../dashboard/RevenueOverview";
import LiveActivity from "../dashboard/LiveActivity";
import TopPerformingBranches from "../dashboard/TopPerformingBranches";
import FleetUtilization from "../dashboard/FleetUtilization";
import EarningsOverview from "../dashboard/EarningOverview";
import RecentBookings from "../dashboard/RecentBooking";
import SystemHealth from "../dashboard/SystemHealth";
import FleetOverviewCards from "../fleetOverview/FleetOverviewCards";
import FleetStatusDistribution from "../fleetOverview/FleetStatusDistribution";
import VehicleUtilization from "../fleetOverview/VechileUtilization";
import VehiclesByLocation from "../fleetOverview/VechileByLocation";
import RecentVehicleActivity from "../fleetOverview/RecentVechileActivity";
import AlertsAndNotifications from "../fleetOverview/AlertsAndNotifications";
import FleetWorkflow from "../fleetOverview/FleetWorkflow";






const FleetOverview = () => {
  
  

  return (
    <div className="bg-[#070707] min-h-screen text-white overflow-x-hidden">
      <AppShell  title="Fleet Overview"
  subtitle="Monitor and manage your entire fleet operations" sidebarFrom="md">
     
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-6 gap-4 m-5">
    </div>
     <FleetOverviewCards/>


      {/* ── SECTION 2 — Booking, Revenue, Live Activity ── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 mx-5 mb-5 items-stretc">
          <div className="xl:col-span-5">
            <FleetStatusDistribution/>
          </div>
          <div className="xl:col-span-3">
            <VehicleUtilization/>
          </div>
          <div className="xl:col-span-4">
            <VehiclesByLocation />
          </div>
        </div>

      {/* Section 3 */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 m-5 items-stretch ">
  <div className="xl:col-span-8 h-full">
    <RecentVehicleActivity />
  </div>

  <div className="xl:col-span-4 h-full">
    <AlertsAndNotifications />
  </div>
</div>

{/* Last Section */}
      <div className="grid grid-cols-1 xl:grid-cols-1 gap-4 m-5">
       <FleetWorkflow/>
      </div>

      </AppShell>

      
    </div>
  );
}

 


export default FleetOverview;