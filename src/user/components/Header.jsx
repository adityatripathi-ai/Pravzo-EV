import { Bell, ChevronDown, Menu, User } from "lucide-react";
import logo from "../../assets/pravzoLogo.jpg";
import { useNavigate, useLocation } from "react-router-dom";

const Header = ({
  onMenuOpen,
  menuButtonClassName = "md:hidden",
  title = "Hello, Rider! 👋",
  subtitle = "Ready to ride and earn today?",
}) => {
  const navigate = useNavigate()
  const location = useLocation()

    const getSelectedValue = () => {
    if (location.pathname.startsWith("/superAdminDashboard")) {
      return "/superAdminDashboard";
    }

    if (location.pathname.startsWith("/dashboard")) {
      return "/dashboard";
    }

    return "/";
  };
  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex h-[80px] items-center gap-3 sm:gap-4 bg-[#070707] border-b border-[#1f1f1f] px-3 sm:px-4 md:px-6">
      {/* Left — logo */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {onMenuOpen && (
          <button
            type="button"
            onClick={onMenuOpen}
            className={`${menuButtonClassName} shrink-0 p-1.5 -ml-1 rounded-lg hover:bg-[#111] text-white`}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="Pravazo"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover"
          />
          <span className="text-[16px] font-bold text-green-500 lowercase">Pravzo</span>
        </div>
      </div>

      {/* Center — greeting */}
      <div className="flex-1 min-w-0 px-1 sm:px-2 md:px-6 lg:px-10">
        <h1 className="font-bold text-[14px] sm:text-[16px] text-white leading-snug truncate">
          {title}
        </h1>
        <p className="text-[12px] sm:text-[14px] text-gray-400 truncate hidden min-[400px]:block">
          {subtitle}
        </p>
      </div>

      {/* Right — actions */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0 ml-auto sm:ml-0">
        <button
          type="button"
          className="relative p-2 rounded-full bg-[#111] border border-green-500/30 hover:bg-[#1a1a1a] transition-colors"
          aria-label="Notifications"
        >
          <Bell className="text-green-500 w-4 h-4 sm:w-5 sm:h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full" />
        </button>
        <button
          type="button"
          className="flex items-center gap-1.5 sm:gap-2 bg-[#111] border border-[#1f1f1f] px-2 sm:px-3 py-1.5 sm:py-2 rounded-full text-[16px] text-white hover:bg-[#1a1a1a] transition-colors"
        >
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
            <User className="w-4 h-4 text-green-500" />
          </div>
           <div className="relative w-full max-w-[140px] sm:max-w-[180px] md:max-w-[220px]">
      <select
        value={getSelectedValue()}
        onChange={(e) => navigate(e.target.value)}
        className="
  w-full
  appearance-none
  rounded-xl
  border
  border-gray-700
  bg-[#111827]
  px-3
  py-2.5
  pr-10
  text-sm
  font-medium
  text-white
  shadow-md
  transition-all
  duration-300
  ease-in-out
  hover:scale-[1.02]
  hover:border-blue-500
  focus:scale-[1.02]
  focus:border-blue-500
  focus:ring-2
  focus:ring-blue-500/20
  cursor-pointer
  sm:text-base
"
      >
        <option value="/">🚴 Rider</option>
        <option value="/dashboard">👨‍💼 Admin</option>
        <option value="/superAdminDashboard">⚡ Super Admin</option>
      </select>

      <ChevronDown
        size={18}
        className="
          pointer-events-none
          absolute
          right-3
          top-1/2
          -translate-y-1/2
          text-gray-400
        "
      />
    </div>
          
          {/* <span className="hidden lg:inline text-green-500 text-[14px]">View Profile</span>
          <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 hidden md:block" /> */}
        </button>
      </div>
    </header>
  );
};

export default Header;
