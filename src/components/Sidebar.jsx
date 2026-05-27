import { NavLink } from "react-router-dom";
import logo from "../assets/pravzoLogo.jpg";
import {
  Home,
  Calendar,
  FileText,
  FileSignature,
  Bell,
  ShieldAlert,
  Wrench,
  BatteryCharging,
  Pill,
  Phone,
  CreditCard,
  User,
  Settings,
  Wallet,
  Gift,
} from "lucide-react";

const menuItems = [
  { icon: Home, name: "Dashboard", to: "/dashboard" },
  { icon: Calendar, name: "Bookings", to: "/booking" },
  { icon: FileText, name: "Vehicle Documents", to: "/documents" },
  { icon: FileSignature, name: "Rental Agreement", to: "/agreement" },
  { icon: Bell, name: "Notifications", dot: true },
  { icon: ShieldAlert, name: "SOS Alert" },
  { icon: Wrench, name: "Breakdown Report" },
  { icon: BatteryCharging, name: "Charging Stations" },
  { icon: Pill, name: "Apollo Pharmacy" },
  { icon: Phone, name: "Emergency Support" },
  { icon: CreditCard, name: "Payment History" },
  { icon: User, name: "Profile" },
  { icon: Settings, name: "Settings" },
];

const linkClass = ({ isActive }) =>
  `w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left text-[16px] transition-colors ${
    isActive ? "bg-green-500/10 text-green-500" : "text-white hover:bg-[#111]"
  }`;

const Sidebar = ({ onClose }) => {
  const handleClick = () => {
    if (onClose) onClose();
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-8">
        <img
          src={logo}
          alt="logo"
          className="w-9 h-9 rounded-full object-cover"
        />
        <h1 className="text-[16px] font-bold text-green-500">pravazo</h1>
      </div>

      <nav aria-label="Main menu">
        <ul className="space-y-1">
          {menuItems.map((item) => {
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
                ) : (
                  <button
                    type="button"
                    onClick={handleClick}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left text-[16px] text-white hover:bg-[#111] transition-colors"
                  >
                    <Icon size={18} />
                    <span className="flex-1">{item.name}</span>
                    {item.dot && (
                      <span className="w-2 h-2 bg-green-500 rounded-full" />
                    )}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="bg-[#111] border border-[#1f1f1f] rounded-2xl p-4 mt-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[16px]">Wallet Balance</p>
            <h1 className="text-2xl font-bold text-green-500">₹1,250.00</h1>
          </div>
          <div className="bg-[#1b1b1b] p-3 rounded-full">
            <Wallet size={24} className="text-green-500" />
          </div>
        </div>
        <button
          type="button"
          className="w-full mt-3 py-2 rounded-xl bg-green-500 hover:bg-green-400 text-black font-bold text-[16px]"
        >
          + Add Money
        </button>
      </div>

      <div className="bg-[#111] border border-[#1d1d1d] rounded-2xl p-4 mt-4">
        <div className="flex items-center gap-3">
          <div className="bg-green-500/20 p-2 rounded-lg">
            <Gift className="text-green-500 w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-[16px]">Refer & Earn</h2>
            <p className="text-[16px]">Invite friends and earn rewards</p>
          </div>
        </div>
        <button
          type="button"
          className="w-full mt-4 py-2 rounded-xl bg-green-500 hover:bg-green-400 text-black font-bold text-[16px]"
        >
          Invite Friends
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
