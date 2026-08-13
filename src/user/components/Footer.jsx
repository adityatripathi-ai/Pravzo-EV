import React from "react";
import logo from "../../assets/pravzoLogo.jpg";
import { Send, ShieldCheck } from "lucide-react";

const Footer = () => {
  return (
    <footer className=" border border-[#162233] rounded-3xl text-white mt-10">
      <div className="px-5 sm:px-8 py-8">
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr_1fr_1.4fr]
            gap-8
          "
        >
          {/* Logo Section */}
          <div className="">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="pravazo"
                className="w-11 h-11 rounded-full object-cover"
              />

              <h2 className="font-bold text-xl">Pravzo</h2>
            </div>

            <p className="mt-4 text-[12px] leading-6 text-white max-w-[260px]">
              India's trusted platform for electric scooter rentals.
              Move smarter, save more and build a sustainable future.
            </p>

            <div className="flex gap-3 mt-6">
              {[
                "ri-instagram-line",
                "ri-facebook-fill",
                "ri-twitter-x-line",
                "ri-youtube-fill",
              ].map((icon) => (
                <div
                  key={icon}
                  className="w-9 h-9 rounded-lg bg-[#111B2B] flex items-center justify-center hover:bg-green-500 cursor-pointer transition"
                >
                  <i className={`${icon} text-sm`} />
                </div>
              ))}
            </div>
          </div>

          {/* Company */}
          <div className="lg:border-l border-[#162233] lg:pl-6">
            <h3 className="text-[#22C55E] text-[14px] font-semibold mb-4">
              Company
            </h3>

            <ul className="space-y-3 text-[12px]">
              <li className="hover:text-white cursor-pointer">
                About Us
              </li>
              <li className="hover:text-white cursor-pointer">
                Contact Us
              </li>
            </ul>
          </div>

          {/* How it Works */}
          <div className="lg:border-l border-[#162233] lg:pl-6">
            <h3 className="text-[#22C55E] text-[14px] font-semibold mb-4">
              How It Works
            </h3>

            <ul className="space-y-3 text-[12px]">
              <li className="hover:text-white cursor-pointer">
                How It Works
              </li>
              <li className="hover:text-white cursor-pointer">
                Safety Tips
              </li>
            </ul>
          </div>

          {/* Plans */}
          <div className="lg:border-l border-[#162233] lg:pl-6">
            <h3 className="text-[#22C55E] text-[14px] font-semibold mb-4">
              Plans & Benefits
            </h3>

            <ul className="space-y-3 text-[12px]">
              <li className="hover:text-white cursor-pointer">
                Subscription Plans
              </li>
              <li className="hover:text-white cursor-pointer">
                Refer & Earn
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="lg:border-l border-[#162233] lg:pl-6">
            <h3 className="text-[#22C55E] text-[14px] font-semibold mb-4">
              Support
            </h3>

            <ul className="space-y-3 text-[12px] ">
              <li className="hover:text-white cursor-pointer">
                Help Center
              </li>
              <li className="hover:text-white cursor-pointer">
                Support Tickets
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:border-l text-[14px] border-[rgb(22,34,51)] lg:pl-6">
            <h3 className="text-[#22C55E] text-sm font-semibold mb-4">
              Legal
            </h3>

            <ul className="space-y-3 text-[12px] color-white">
              <li className="hover:text-white  color-white cursor-pointer">
                Privacy Policy
              </li>
              <li className="hover:text-white color-white cursor-pointer">
                Terms & Conditions
              </li>
              <li className="hover:text-white color-white cursor-pointer">
                Refund Policy
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:border-l  color-white border-[#162233] lg:pl-6 sm:col-span-2 md:col-span-3 lg:col-span-1">
            <h3 className="text-[#22C55E] text-[14px] font-semibold mb-4">
              Stay Updated
            </h3>

            <p className="text-[12px] color-white leading-5 mb-4">
              Subscribe to get the latest updates, offers and news.
            </p>

            <div className="flex overflow-hidden rounded-lg border border-[#253347]">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 text-white px-3 py-2 text-sm outline-none "
              />

              <button className="bg-green-500 hover:bg-green-400 px-3 flex items-center justify-center transition">
                <Send size={14} className="text-black" />
              </button>
            </div>

            <p className="mt-3 flex items-center gap-2 text-[12px]">
              <ShieldCheck
                size={14}
                className="text-green-500"
              />
              We respect your privacy
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

