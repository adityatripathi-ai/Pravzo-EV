// Sidebar.jsx
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Building2,
  UserCog,
  Handshake,
  CalendarCheck,
  CreditCard,
  BarChart3,
  Settings,
  Bell,
  FileText,
  Wallet,
  Receipt,
  Bike,
  Wrench,
  Shield,
  Briefcase,
  TrendingUp,
  LifeBuoy,
  LogOut,
} from "lucide-react";

const menuSections = [
  {
    items: [
      {
        name: "Dashboard",
        icon: LayoutDashboard,
        active: true,
        to : "/superAdminDashboard"
      },
    ],
  },

  {
    title: "PLATFORM",
    items: [
      { name: "User Management", icon: Users, to:"/userManagement"},
      { name: "Branch Management", icon: Building2, to:"/branchManagement" },
      { name: "Admin Management", icon: UserCog, to:"/adminManagement" },
      { name: "Partner Management", icon: Handshake, to:"/partnerManagement" },
      { name: "Booking Overview", icon: CalendarCheck, to:"/bookingOverview" },
      { name: "Payments & Finance", icon: CreditCard, to:"/paymentAndFinance" },
      { name: "Reports & Analytics", icon: BarChart3, to:"/reportAnalytics" },
      { name: "System Settings", icon: Settings, to:"/systemsSettings" },
      { name: "Notifications", icon: Bell, to:"/notifications" },
      { name: "Audit Logs", icon: FileText , to:"/auditLogs"},
    ],
  },

  {
    title: "FINANCE",
    items: [
      { name: "Finance Overview", icon: Wallet, to:"/financeOverview" },
      { name: "Transactions", icon: CreditCard , to:"/transaction"},
      { name: "Payout Management", icon: Receipt, to:"/payoutManagement" },
      { name: "Commission Management", icon: Wallet, to:"/commisionManagement" },
      { name: "Invoicing", icon: FileText, to:"/invoicing" },
      { name: "Tax Management", icon: Receipt, to:"/taxManagement" },
    ],
  },

  {
    title: "VEHICLE WITH JOB",
    items: [
      { name: "Fleet Overview", icon: Bike, to:"/fleetOverview" },
      { name: "All Vehicles", icon: Bike, to:"/allVechile" },
      { name: "Vehicle Documents", icon: FileText, to:"/vechileDocuments" },
      { name: "Maintenance", icon: Wrench, to:"/maintenance" },
      { name: "Insurance", icon: Shield, to:"/insurance" },
      { name: "RC & Permits", icon: FileText },
      { name: "Jobs & Assignments", icon: Briefcase },
      { name: "Job History", icon: FileText },
      { name: "Vehicle Utilization", icon: TrendingUp },
    ],
  },

  {
    title: "USERS EARNING TRACK",
    items: [
      { name: "Earning Overview", icon: Wallet },
      { name: "Earnings by Users", icon: TrendingUp },
      { name: "Payout History", icon: Receipt },
      { name: "Incentives & Bonuses", icon: Wallet },
      { name: "Performance Rewards", icon: TrendingUp },
    ],
  },
];

const linkClass = ({ isActive }) =>
  `w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left text-[16px] transition-colors ${
    isActive ? "bg-green-500/10 text-green-500" : "text-white hover:bg-[#111]"
  }`;

export default function Sidebar({ onClose }) {
  const handleClick = () => {
    if (onClose) onClose();
  };
  return (
    <aside className="w-[300px] border-r border-[#12243F] h-full flex flex-col">

      <div className="flex-1 overflow-y-auto py-3">

        {menuSections.map((section, index) => (
          <div key={index} className="mb-5">

            {section.title && (
              <h3 className="px-3 mb-2 text-[11px] uppercase text-gray-500 font-semibold">
                {section.title}
              </h3>
            )}

            {section.items.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.name}>
                {item.to ? (
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    onClick={handleClick}
                    className={linkClass}
                  >
                    <Icon size={18} />
                    <span className="flex-1">{item.name}</span>
                    {item.dot && (
                      <span className="w-2 h-2 bg-green-500 rounded-full" />
                    )}
                  </NavLink>
                ):(
                <button
                  key={item.name}
                  onClick={onClose}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all mb-1
                  ${
                    item.active
                      ? "bg-green-600/20 border border-green-500/30 text-green-400"
                      : "text-gray-300 hover:bg-[#10243f]"
                  }`}
                >
                  <Icon size={17} />
                  <span>{item.name}</span>
                </button>)}
                </li>
              );
            })}
          </div>
        ))}
      </div>

      <div className="border-t border-[#12243F] p-2">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:bg-[#10243f]">
          <LifeBuoy size={17} />
          Support & Help
        </button>

        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-red-500 hover:bg-red-500/10">
          <LogOut size={17} />
          Logout
        </button>
      </div>

    </aside>
  );
}