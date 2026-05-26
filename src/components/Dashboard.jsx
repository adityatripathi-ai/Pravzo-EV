import { useState } from "react";
import heroImg from "../assets/BikeImg2.png";
import bikeImg1 from "../assets/bike.jpg";
import bikeImg2 from "../assets/BikeImg2.png";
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
  Search,
  Menu,
  X,
  MapPin,
  Crosshair,
  Heart,
  Gauge,
  Zap,
  ChevronDown,
  Gift,
  ChevronRight,
  Send,
  ShieldCheck,
} from "lucide-react";

const Dashboard = () => {
  const [open, setOpen] = useState(false);
  const [liked, setLiked] = useState({});

  const bikes = [
    {
      name: "Pravazo X1",
      price: "₹350/week",
      range: "120 km",
      speed: "70 km/h",
      badge: "High Range",
      badgeColor: "text-green-400 bg-green-500/10",
      image: bikeImg2,
    },
    {
      name: "Pravazo NEX",
      price: "₹300/week",
      range: "100 km",
      speed: "60 km/h",
      badge: "Popular",
      badgeColor: "text-blue-400 bg-blue-500/10",
      image: bikeImg1,
    },
    {
      name: "Pravazo GO",
      price: "₹250/week",
      range: "80 km",
      speed: "50 km/h",
      badge: "Budget Friendly",
      badgeColor: "text-yellow-400 bg-yellow-500/10",
      image: bikeImg1,
      imagePosition: "object-left",
    },
    {
      name: "Pravazo Elite",
      price: "₹400/week",
      range: "140 km",
      speed: "75 km/h",
      badge: "Premium",
      badgeColor: "text-purple-400 bg-purple-500/10",
      image: bikeImg2,
      imagePosition: "object-left",
    },
  ];

  const toggleLike = (index) => {
    setLiked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div className="bg-[#070707] min-h-screen text-white flex flex-col md:flex-row overflow-x-hidden">

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen w-[280px] bg-[#0a0a0a] p-5 z-50 transition-transform duration-300 overflow-y-auto hide-scroll
        ${open ? "translate-x-0" : "-translate-x-full"} md:hidden`}
      >
        <button onClick={() => setOpen(false)} className="mb-4">
          <X />
        </button>
        <Sidebar />
      </div>

      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Desktop Sidebar */}
      <div className="hidden md:block w-[260px] shrink-0 p-5 border-r border-[#1f1f1f] overflow-y-auto hide-scroll max-h-screen sticky top-0">
        <Sidebar />
      </div>

      {/* Main */}
      <div className="flex-1 w-full min-w-0 p-3 sm:p-4 md:p-6 pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-6">

        {/* Navbar */}
        <div className="flex justify-between items-start sm:items-center mb-4 sm:mb-6 gap-2 sm:gap-3">
          <div className="flex gap-2 sm:gap-3 items-center min-w-0 flex-1">
            <button
              onClick={() => setOpen(true)}
              className="md:hidden shrink-0 p-1.5 -ml-1 rounded-lg hover:bg-[#111]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h2 className="font-bold text-base sm:text-lg md:text-xl leading-snug">
                Hello, Rider! 👋
              </h2>
              <p className="text-[18px] sm:text-sm line-clamp-2 sm:line-clamp-1">
                Ready to ride and earn today?
              </p>
            </div>
          </div>

          <div className="flex gap-2 sm:gap-3 md:gap-4 items-center shrink-0">
            <button
              className="relative p-2 rounded-full bg-[#111] hover:bg-[#1a1a1a]"
              aria-label="Notifications"
            >
              <Bell className="text-green-500 w-4 h-4 sm:w-5 sm:h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full" />
            </button>
            <button className="flex items-center gap-1.5 sm:gap-2 bg-[#111] px-2 sm:px-3 py-1.5 sm:py-2 rounded-full text-sm">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-green-500" />
              </div>
              <span className="hidden xs:inline sm:inline font-medium text-[18px] sm:text-sm">
                Rider
              </span>
              <span className="hidden lg:inline text-green-500 text-[18px]">
                View Profile
              </span>
              <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 hidden sm:block" />
            </button>
          </div>
        </div>

        {/* Hero — */}
        <div className="rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col lg:flex-row bg-black lg:min-h-[400px]">
          {/* Image — mobile  */}
          <div className="relative w-full h-[160px] min-[400px]:h-[180px] sm:h-[220px] md:h-[260px] lg:order-2 lg:w-[48%] lg:h-auto lg:min-h-[400px] shrink-0">
            <img
              src={heroImg}
              alt="Electric scooter with charging station"
              className="absolute inset-0 w-full h-full object-cover object-[center_35%] sm:object-center lg:object-right"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent lg:hidden pointer-events-none" />
            <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-black via-black/70 via-[22%] to-transparent pointer-events-none" />
          </div>

          {/* Content */}
          <div className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col gap-4 sm:gap-6 lg:gap-8 z-10 lg:order-1 lg:max-w-[52%] lg:justify-between">
            <div>
              <p className="text-green-500 text-[18px] sm:text-sm font-semibold tracking-wide">
                Go Electric. Go Further.
              </p>
              <div>
              <h1 className="text-2xl text-[18px]   lg:text-[2.75rem] font-bold mt-1.5 ">
                Move Smarter.{" "}
              </h1>
               </div>

               <div>
                <h1 className="text-green-500 text-2xl min-[400px]:text-[1.65rem] sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold mt-1.5 sm:mt-2 leading-[1.15]">Earn Better.</h1>
                </div>
              <p className="mt-2 sm:mt-3 text-[18px] sm:text-sm md:text-base max-w-md">
                Rent electric scooters and grow your earnings with Pravazo.
              </p>
            </div>

            <div className="bg-[#111] border border-[#2a2a2a] rounded-xl sm:rounded-2xl flex items-center p-2.5 sm:p-3 md:p-4 gap-2 sm:gap-3 w-full max-w-lg">
              <MapPin className="text-green-500 shrink-0 w-4 h-4 sm:w-5 sm:h-5" />
              <div className="flex-1 min-w-0">
                <p className="text-green-500 text-[16px]  font-semibold mb-0.5">
                  Search Location
                </p>
                <input
                  className="bg-transparent outline-none w-full text-[18px]"
                  placeholder="Enter location : Lucknow"
                />
              </div>
              <button
                type="button"
                className="p-2 sm:p-2.5 rounded-lg sm:rounded-xl bg-[#1a1a1a] hover:bg-[#252525] border border-[#333] shrink-0"
                aria-label="Use current location"
              >
                <Crosshair className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-500" />
              </button>
            </div>
          </div>
        </div>

        {/* Vehicle Cards */}
        <div className="flex justify-between items-center mt-6 sm:mt-8 mb-3 sm:mb-4 gap-2">
          <h2 className="font-bold text-base text-[18px] md:text-xl leading-tight pr-2">
            Available Vehicles Near You
          </h2>
          <button className="text-green-500  flex items-center  gap-1 shrink-0 whitespace-nowrap">
            View all <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 text-[18px] xl:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
          {bikes.map((bike, index) => (
            <div
              key={index}
              className="bg-[#0f0f0f] text-[18px] rounded-xl sm:rounded-2xl p-3.5 sm:p-4 border border-[#1f1f1f] hover:border-green-500/30 transition-colors"
            >
              <div className="flex justify-between items-start text-[18px] mb-3">
                <span
                  className={`text-[18px] font-medium px-2 py-1 rounded-lg ${bike.badgeColor}`}
                >
                  {bike.badge}
                </span>
                <button
                  onClick={() => toggleLike(index)}
                  className="p-1.5 rounded-full hover:bg-[#1a1a1a]"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      liked[index]
                        ? "fill-green-500 text-green-500"
                        : " text-white"
                    }`}
                  />
                </button>
              </div>

              <img
                src={bike.image}
                alt={bike.name}
                className={`h-[120px] min-[480px]:h-[130px] sm:h-[150px] text-[18px] rounded-lg sm:rounded-xl w-full object-cover ${bike.imagePosition ?? "object-center"}`}
              />

              <h3 className="mt-4 text-[18px] font-bold">{bike.name}</h3>

              <div className="flex gap-4 mt-2 text-[18px]">
                <span className="flex items-center gap-1">
                  <Gauge className="w-3.5 h-3.5 text-[18px] text-green-500" />
                  {bike.range}
                </span>
                <span className="flex text-[18px] items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-green-500" />
                  {bike.speed}
                </span>
              </div>

              <div className="flex justify-between items-center text-[18px] mt-4">
                <h3 className="font-bold text-green-500">{bike.price}</h3>
                <span className=" text-green-400 bg-green-500/10 px-2 py-1 rounded-full">
                  Available
                </span>
              </div>

              <button className="w-full bg-green-500 hover:bg-green-400 text-[18px] rounded-xl py-2.5 mt-4 text-black font-bold text-sm transition-colors">
                Book Now
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="bg-[#0B0F14] text-white rounded-2xl sm:rounded-3xl border text-[18px] border-gray-800 p-4 sm:p-6 md:p-8 mt-6 sm:mt-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-10">
            <div>
              <div className="flex items-center gap-2">
                <img src={logo} alt="pravazo" className="w-10 h-10 rounded-full object-cover" />
                <h1 className="text-2xl text-[18px] font-bold">pravazo</h1>
              </div>
              <p className=" mt-4 text-[18px] leading-7">
                India&apos;s trusted platform for electric scooter rentals. Move
                smarter, save more and build a sustainable future.
              </p>
              <div className="flex gap-3 mt-6">
                {["ri-instagram-line", "ri-facebook-fill", "ri-twitter-x-line", "ri-youtube-fill"].map(
                  (icon) => (
                    <div
                      key={icon}
                      className="w-10 h-10 text-[18px] rounded-xl bg-[#141A22] flex justify-center items-center cursor-pointer hover:bg-green-500 duration-300"
                    >
                      <i className={icon}></i>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="lg:border-l text-[18px] border-gray-800 lg:pl-8">
              <h2 className="font-semibold text-lg mb-4">Company</h2>
              <ul className="space-y-2.5 text-[18px]">
                {["About Us", "Careers", "Blog", "Press", "Contact Us"].map((item) => (
                  <li key={item} className="hover:text-white cursor-pointer">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:border-l border-gray-800 lg:pl-8">
              <h2 className="font-semibold text-lg mb-4">Rider</h2>
              <ul className="space-y-2.5  text-[18px]">
                {[
                  "How it Works",
                  "Safety Tips",
                  "Earning Guide",
                  "Subscription Plans",
                  "Refer & Earn",
                ].map((item) => (
                  <li key={item}className="hover:text-white cursor-pointer">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:border-l text-[18px] border-gray-800 lg:pl-8">
              <h2 className="font-semibold text-lg mb-4">Support</h2>
              <ul className="space-y-2.5 text-[18px]">
                {[
                  "Help Center",
                  "Support Tickets",
                  "Privacy Policy",
                  "Terms of Service",
                  "Refund Policy",
                ].map((item) => (
                  <li key={item} className="hover:text-white cursor-pointer">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:border-l border-gray-800 lg:pl-8 sm:col-span-2 lg:col-span-1">
              <h2 className="font-semibold text-lg mb-4">Stay Updated</h2>
              <p className="text-[18px] mb-4">
                Subscribe to get the latest updates, offers and news.
              </p>
              <div className="flex bg-[#141A22] rounded-xl text-[18px] overflow-hidden border border-gray-700">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-transparent text-[18px] color-white w-full px-4 py-3 outline-none text-sm min-w-0"
                />
                <button className="bg-green-500 hover:bg-green-400 px-4 shrink-0">
                  <Send className="w-4 h-4 text-black" />
                </button>
              </div>
              <p className="text-[18px] mt-3 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-green-500 shrink-0" />
                We respect your privacy
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <nav
        className="fixed md:hidden bottom-0 left-0 right-0 w-full text-[18px] bg-[#0a0a0a]/95 backdrop-blur-md px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] flex justify-around border-t border-[#222] z-30"
        aria-label="Mobile navigation"
      >
        <button type="button" className="flex flex-col text-[18px] items-center gap-0.5 min-w-[4rem] py-1">
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button type="button" className="flex flex-col items-center gap-0.5 min-w-[4rem] py-1 text-[18px]">
          <Calendar className="w-5 h-5" />
          <span className="text-[10px]">Bookings</span>
        </button>
        <button type="button" className="flex flex-col items-center gap-0.5 min-w-[4rem] py-1 text-[18px]">
          <BatteryCharging className="w-5 h-5" />
          <span className="text-[10px]">Charging</span>
        </button>
        <button type="button" className="flex flex-col items-center gap-0.5 min-w-[4rem] py-1 text-[18px]">
          <User className="w-5 h-5" />
          <span className="text-[10px]">Profile</span>
        </button>
      </nav>
    </div>
  );
}

function Sidebar() {
  const mainMenu = [
    { icon: <Home size={18} />, name: "Home", active: true },
    { icon: <Calendar size={18} />, name: "Bookings" },
    { icon: <FileText size={18} />, name: "Vehicle Documents" },
    { icon: <FileSignature size={18} />, name: "Rental Agreement" },
    { icon: <Bell size={18} />, name: "Notifications", dot: true },
     { icon: <ShieldAlert size={18} />, name: "SOS Alert" },
    { icon: <Wrench size={18} />, name: "Breakdown Report" },
    { icon: <BatteryCharging size={18} />, name: "Charging Stations" },
    { icon: <Pill size={18} />, name: "Apollo Pharmacy" },
    { icon: <Phone size={18} />, name: "Emergency Support" },
      { icon: <CreditCard size={18} />, name: "Payment History" },
    { icon: <User size={18} />, name: "Profile" },
    { icon: <Settings size={18} />, name: "Settings" },
  ];



  const MenuItem = ({ item }) => (
    <div
      className={`flex gap-3 items-center py-2 px-3 rounded-xl cursor-pointer text-[18px]
      ${item.active ? "bg-green-500/10 text-green-500" : "text:white hover:text-white hover:bg-[#111]"}`}
    >
      {item.icon}
      <span className="flex-1">{item.name}</span>
      {item.dot && <span className="w-2 h-2 bg-green-500 rounded-full" />}
    </div>
  );

  return (
    <div>
      <div className="flex items-center text-[18px] gap-2 mb-8">
        <img src={logo} alt="pravazo" className="w-9 h-9 rounded-full object-cover" />
        <h1 className="text-2xl text-green-500 font-bold">pravazo</h1>
      </div>

      <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-2 px-3">
        
      </p>
      <div className="space-y-1">
        {mainMenu.map((item, i) => (
          <MenuItem key={i} item={item} />
        ))}
      </div>

      
     

      <div className="bg-[#111] text-[18px] rounded-2xl p-4 mt-8 border border-[#1f1f1f]">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-[18px]">Wallet Balance</p>
            <h1 className="text-green-500 text-2xl font-bold">₹1,250.00</h1>
          </div>
          <div className="bg-[#1b1b1b] p-3 rounded-full">
            <Wallet className="text-green-500" size={24} />
          </div>
        </div>
        <button className="bg-green-500 hover:bg-green-400 text-black w-full py-2 rounded-xl mt-3 font-bold text-sm">
          + Add Money
        </button>
      </div>

      <div className="bg-[#111] rounded-2xl p-4 mt-4 border border-[#1d1d1d]">
        <div className="flex items-center gap-3">
          <div className="bg-green-500/20 p-2 rounded-lg">
            <Gift className="text-green-500 w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-[18px]">Refer & Earn</h2>
            <p className="text-[18px]">Invite friends and earn rewards</p>
          </div>
        </div>
        <button className="w-full bg-green-500 hover:bg-green-400 text-black py-2 rounded-xl mt-4 font-bold text-[18px]">
          Invite Friends
        </button>
      </div>
    </div>
  );
}


export default Dashboard;