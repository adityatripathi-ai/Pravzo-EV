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



const stats = [
  {
    title: "Total Users",
    value: "12,540",
    growth: "+12.5%",
    icon: Users,
    color: "text-green-400",
    bg: "bg-green-500/10",
    sparkColor: "#22c55e",
    spark: [30, 45, 35, 60, 45, 70, 55, 80, 65, 90, 75, 95],
  },
  {
    title: "Total Bookings",
    value: "8,965",
    growth: "+18.7%",
    icon: CalendarDays,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    sparkColor: "#3b82f6",
    spark: [20, 40, 30, 55, 40, 65, 50, 75, 60, 85, 70, 88],
  },
  {
    title: "Total Revenue",
    value: "₹24,75,680",
    growth: "+16.3%",
    icon: IndianRupee,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    sparkColor: "#a855f7",
    spark: [25, 42, 38, 58, 48, 68, 55, 78, 62, 88, 72, 92],
  },
  {
    title: "Active Vehicles",
    value: "5,650",
    growth: "+9.5%",
    icon: Bike,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    sparkColor: "#f97316",
    spark: [35, 50, 42, 62, 50, 70, 58, 78, 65, 82, 70, 85],
  },
  {
    title: "Total Payouts",
    value: "₹18,42,300",
    growth: "+14.6%",
    icon: Wallet,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    sparkColor: "#06b6d4",
    spark: [28, 45, 36, 58, 46, 68, 54, 76, 63, 86, 73, 90],
  },
  {
    title: "Active Branches",
    value: "48",
    growth: "+6.3%",
    icon: Building2,
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    sparkColor: "#eab308",
    spark: [22, 38, 30, 52, 42, 62, 50, 72, 60, 80, 68, 82],
  },
];

// Sparkline SVG component
function Sparkline({ data, color }) {
  const w = 120, h = 40;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * h;
    return `${x},${y}`;
  }).join(" ");

  const area = [
    `0,${h}`,
    ...data.map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${x},${y}`;
    }),
    `${w},${h}`,
  ].join(" ");

  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`g${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#g${color.replace("#","")})`} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

const SuperAdminDashboard = () => {
  
  

  return (
    <div className="bg-[#070707] min-h-screen text-white overflow-x-hidden">
      <AppShell  title="Super Admin Dashboard"
  subtitle="Welcome back, Super Admin!" sidebarFrom="md">
     
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-6 gap-4 m-5">
      {stats.map((item, index) => {
        const Icon = item.icon;

        return (
          <div
            key={index}
            className=" border border-[#13304D] rounded-xl p-4 hover:border-green-500/30 transition-all"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-xs">
                  {item.title}
                </p>

                <h2 className="text-white text-2xl font-bold mt-2">
                  {item.value}
                </h2>

                <p className="text-green-400 text-xs mt-2">
                  ↑ {item.growth} vs last month
                </p>
              </div>

              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.bg}`}
              >
                <Icon className={item.color} size={24} />
              </div>
            </div>

            {/* Mini Graph */}
            <div className="mt-4">
              <Sparkline data={item.spark} color={item.sparkColor} />
            </div>
          </div>
        );
      })}
    </div>


      {/* ── SECTION 2 — Booking, Revenue, Live Activity ── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 mx-5 mb-5 items-stretch">
          <div className="xl:col-span-5">
            <BookingOverview/>
          </div>
          <div className="xl:col-span-3">
            <RevenueOverview/>
          </div>
          <div className="xl:col-span-4">
            <LiveActivity />
          </div>
        </div>

      {/* Section 3 */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 m-5">
        <TopPerformingBranches />
        <FleetUtilization />
        <EarningsOverview />
      </div>

{/* Last Section */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 m-5">
        <div className="xl:col-span-8">
          <RecentBookings />
        </div>
        <div className="xl:col-span-4">
          <SystemHealth />
        </div>
      </div>

      </AppShell>

      {/* Mobile Bottom Nav */}
      <nav
        className="fixed md:hidden bottom-0 left-0 right-0 w-full text-[16px] bg-[#0a0a0a]/95 backdrop-blur-md px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] flex justify-around border-t border-[#222] z-30"
        aria-label="Mobile navigation"
      >
        <button type="button" className="flex flex-col text-[16px] items-center gap-0.5 min-w-[4rem] py-1">
          <Home className="w-5 h-5" />
          <span className="text-[16px] font-medium">Home</span>
        </button>
        <button type="button" className="flex flex-col items-center gap-0.5 min-w-[4rem] py-1 text-[16px]">
          <Calendar className="w-5 h-5" />
          <span className="text-[16px]">Bookings</span>
        </button>
        <button type="button" className="flex flex-col items-center gap-0.5 min-w-[4rem] py-1 text-[16px]">
          <BatteryCharging className="w-5 h-5" />
          <span className="text-[16px]">Charging</span>
        </button>
        <button type="button" className="flex flex-col items-center gap-0.5 min-w-[4rem] py-1 text-[16px]">
          <User className="w-5 h-5" />
          <span className="text-[16px]">Profile</span>
        </button>
      </nav>
    </div>
  );
}

 


export default SuperAdminDashboard;