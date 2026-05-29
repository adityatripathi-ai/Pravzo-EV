import React from 'react'
import logo from "../assets/pravzoLogo.jpg";
import {Home,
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

const Footer = () => {
  return (
    <div>
       {/* Footer */}
        <div className="bg-[#0B0F14] text-white rounded-2xl sm:rounded-3xl border text-[16px] border-gray-800 p-4 sm:p-6 md:p-8 mt-6 sm:mt-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3 sm:gap-8 lg:gap-10">
            <div>
              <div className="flex items-center gap-2">
                <img src={logo} alt="pravazo" className="w-10 h-10 rounded-full object-cover" />
                <h1 className="text-2xl text-[16px] font-bold">pravazo</h1>
              </div>
              <p className=" mt-4 text-[16px] leading-7">
                India&apos;s trusted platform for electric scooter rentals. Move
                smarter, save more and build a sustainable future.
              </p>
              <div className="flex gap-3 mt-6">
                {["ri-instagram-line", "ri-facebook-fill", "ri-twitter-x-line", "ri-youtube-fill"].map(
                  (icon) => (
                    <div
                      key={icon}
                      className="w-10 h-10 text-[16px] rounded-xl bg-[#141A22] flex justify-center items-center cursor-pointer hover:bg-green-500 duration-300"
                    >
                      <i className={icon}></i>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="lg:border-l text-[16px] border-gray-800 lg:pl-8">
              <h2 className="font-semibold text-[16px] text-white mb-4">Company</h2>
              <ul className="space-y-2.5 text-[16px]">
                {["About Us",  "Contact Us"].map((item) => (
                  <li key={item} className="hover:text-white cursor-pointer">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:border-l text-[16px] border-gray-800 lg:pl-8">
              <h2 className="font-semibold text-[16px] text-white mb-4">How it Works</h2>
              <ul className="space-y-2.5 text-[16px]">
                {["How it Works", "Safety Tips",].map((item) => (
                  <li key={item} className="hover:text-white cursor-pointer">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:border-l border-gray-800 lg:pl-8">
              <h2 className="font-semibold text-[16px] text-white mb-4">Plans & Benefits</h2>
              <ul className="space-y-2.5  text-[16px]">
                {[          
                  "Subscription Plans",
                  "Refer & Earn",
                ].map((item) => (
                  <li key={item}className="hover:text-white cursor-pointer">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:border-l text-[16px] border-gray-800 lg:pl-8">
              <h2 className="font-semibold text-[16px] text-white mb-4">Support</h2>
              <ul className="space-y-2.5 text-[16px]">
                {[
                  "Help Center",
                  "Support Tickets",
                  
                ].map((item) => (
                  <li key={item} className="hover:text-white cursor-pointer">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:border-l text-[16px] border-gray-800 lg:pl-8">
              <h2 className="font-semibold text-[16px] text-white mb-4">Legal</h2>
              <ul className="space-y-2.5 text-[16px]">
                {[
                  "Privacy Policy",
                  "Terms and Condition"    
                ].map((item) => (
                  <li key={item} className="hover:text-white cursor-pointer">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:border-l border-gray-800 lg:pl-8 sm:col-span-2 lg:col-span-1">
              <h2 className="font-semibold text-[16px] text-white mb-4">Stay Updated</h2>
              <p className="text-[16px] mb-4">
                Subscribe to get the latest updates, offers and news.
              </p>
              <div className="flex bg-[#141A22] rounded-xl text-[16px] overflow-hidden border border-gray-700">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-transparent text-[16px] text-white placeholder:text-white w-full px-4 py-3 outline-none min-w-0"
                />
                <button className="bg-green-500 hover:bg-green-400 px-4 shrink-0">
                  <Send className="w-4 h-4 text-black" />
                </button>
              </div>
              <p className="text-[16px] mt-3 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-green-500 shrink-0" />
                We respect your privacy
              </p>
            </div>
          </div>
        </div>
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
  )
}

export default Footer
