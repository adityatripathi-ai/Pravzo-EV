import { useState } from "react";
import heroImg from "../../assets/BikeImg2.png";
import AppShell from "./AppShell";
import Footer from "./Footer";
import VehicleCardsSection from "./VehicleCardsSection";
import bikeImg1 from "../../assets/bike.jpg";
import bikeImg2 from "../../assets/BikeImg2.png";
import {Home,
  Calendar,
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
  Wallet,
  Search,
  MapPin,
  Crosshair,
  Gift,
} from "lucide-react";

const Dashboard = () => {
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
      name: "Pravazo X1",
      price: "₹350/week",
      range: "120 km",
      speed: "70 km/h",
      badge: "High Range",
      badgeColor: "text-green-400 bg-green-500/10",
      image: bikeImg2,
    },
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
    <div className="bg-[#070707] min-h-screen text-white overflow-x-hidden">
      <AppShell sidebarFrom="md">
      <div className="p-3 sm:p-4 md:p-6 pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-6 min-w-0">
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
              <p className="text-green-500 text-[16px] font-semibold tracking-wide">
                Go Electric. Go Further.
              </p>
              <div>
              <h1 className="text-2xl text-[16px]   lg:text-[2.75rem] font-bold mt-1.5 ">
                Move Smarter.{" "}
              </h1>
               </div>

               <div>
                <h1 className="text-green-500 text-2xl min-[400px]:text-[1.65rem] sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold mt-1.5 sm:mt-2 leading-[1.15]">Earn Better.</h1>
                </div>
              <p className="mt-2 sm:mt-3 text-[16px] text-white max-w-md">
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
                  className="bg-transparent outline-none w-full text-[16px] text-white placeholder:text-white"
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

        <VehicleCardsSection
          bikes={bikes}
          liked={liked}
          onToggleLike={toggleLike}
        />
        <VehicleCardsSection
          bikes={bikes}
          liked={liked}
          onToggleLike={toggleLike}
        />
        

        <Footer />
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

 


export default Dashboard;