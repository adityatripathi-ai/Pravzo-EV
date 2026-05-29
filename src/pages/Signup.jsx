import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import bikeImg from "../assets/bike.jpg";
import pravzoLogo from "../assets/pravzoLogo.jpg";

import {
  User,
  Phone,
 Mail,
  Lock,
  ShieldCheck,
  Zap,
  Wallet,
} from "lucide-react";
import { div } from "framer-motion/client";

const Signup= () => {
  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirm, setShowConfirm] =
    useState(false);

  return (
    
    <div className="min-h-screen w-full bg-black p-2 md:p-3 overflow-x-hidden text-white" >
<div className="h-full w-full overflow-hidden" >
      {/* SECURE BADGE */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 z-50 hidden md:block">
        <div className="flex items-center gap-2 px-5 py-2 rounded-xl border border-[#161616] bg-[#0A0A0A] text-[16px] ">
          <ShieldCheck
            size={15}
            className="text-green-500"
          />
          Secure & Trusted Platform
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="relative w-full min-h-[calc(100vh-16px)] rounded-[20px] md:rounded-[32px] border border-[#121212] bg-[#020202] overflow-hidden flex flex-col lg:flex-row px-4 md:px-8 py-4 md:py-6">

        {/* LEFT SIDE */}
        <div className="relative w-full lg:w-1/2 h-[320px] lg:h-auto overflow-hidden pr-0 lg:pr-6">

          {/* MOBILE VIEW */}
          <div className="block lg:hidden relative w-full h-full">

            {/* LOGO */}
            <div className="flex items-center gap-3 relative z-30">
              <div className="w-16 h-16 rounded-full flex items-center justify-center">
                <img src={pravzoLogo} alt="" />
              </div>

              <h1 className="text-[20px] font-semibold tracking-wide">
                pravazo
              </h1>
            </div>

            {/* MOBILE BIKE */}
            <img
              src={bikeImg}
              alt="Bike"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] object-contain z-[2]"
            />

            {/* GLOW */}
            <div className="absolute bottom-[20px] left-1/2 -translate-x-1/2 w-[220px] h-[220px] rounded-full bg-green-500/20 blur-[90px]" />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black z-[3]" />
          </div>

          {/* DESKTOP VIEW */}
          <div className="hidden lg:block">

            {/* LOGO */}
            <div className="flex items-center gap-3 relative z-30">
              <div className="w-20 h-20 rounded-full flex items-center justify-center">
                <img src={pravzoLogo} alt="" />
              </div>

              <h1 className="text-[22px] font-semibold tracking-wide">
                pravazo
              </h1>
            </div>

            {/* LEFT CONTENT */}
            <div className="relative z-20 mt-14">

              <h2 className="text-[72px] leading-[74px] font-bold tracking-[-4px]">
                Move Smarter.
                <br />
                Earn{" "}
                <span className="text-green-500">
                  Better.
                </span>
              </h2>

              <p className="mt-5 text-[19px] leading-[32px] max-w-[430px]">
                Rent electric scooters, complete rides,
                and grow your earnings with Pravazo.
              </p>

              {/* FEATURES */}
              <div className="mt-14 space-y-8">

                {/* ITEM */}
                <div className="flex items-start gap-5">
                  <div className="w-[56px] h-[56px] rounded-2xl border border-[#161616] bg-[#080808] flex items-center justify-center">
                    <Zap
                      size={24}
                      className="text-green-500"
                    />
                  </div>

                  <div>
                    <h4 className="text-[24px] font-semibold">
                      100% Electric
                    </h4>

                    <p className=" text-[16px] leading-7 mt-1">
                      Zero emissions,
                      <br />
                      pure performance
                    </p>
                  </div>
                </div>

                {/* ITEM */}
                <div className="flex items-start gap-5">
                  <div className="w-[56px] h-[56px] rounded-2xl border border-[#161616] bg-[#080808] flex items-center justify-center">
                    <ShieldCheck
                      size={24}
                      className="text-green-500"
                    />
                  </div>

                  <div>
                    <h4 className="text-[24px] font-semibold">
                      Safe & Reliable
                    </h4>

                    <p className=" text-[16px] leading-7 mt-1">
                      Your safety is our
                      <br />
                      top priority
                    </p>
                  </div>
                </div>

                {/* ITEM */}
                <div className="flex items-start gap-5">
                  <div className="w-[56px] h-[56px] rounded-2xl border border-[#161616] bg-[#080808] flex items-center justify-center">
                    <Wallet
                      size={24}
                      className="text-green-500"
                    />
                  </div>

                  <div>
                    <h4 className="text-[24px] font-semibold">
                      Earn More
                    </h4>

                    <p className=" text-[16px] leading-7 mt-1">
                      More rides,
                      <br />
                      more earnings
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* BIKE AREA */}
            <div className="absolute inset-0 pointer-events-none">

              {/* GREEN GLOW */}
              <div className="absolute bottom-[40px] right-[60px] w-[420px] h-[420px] rounded-full bg-green-500/20 blur-[130px]" />

              {/* TOP BLACK FADE */}
              <div className="absolute top-0 left-0 w-full h-[180px] bg-gradient-to-b from-black via-black/80 to-transparent z-[5]" />

              {/* LEFT BLACK FADE */}
              <div className="absolute left-30 top-0 w-[500px] h-full bg-gradient-to-r from-[#000000] via-[#000000f2] to-transparent z-10" />

              {/* EXTRA LEFT DARK OVERLAY */}
              <div className="absolute bottom-0 left-0 w-[420px] h-[420px] bg-black/50 blur-[70px] z-[4]" />

              {/* BIKE IMAGE */}
              <img
                src={bikeImg}
                alt="Bike"
                className="absolute bottom-[-10px] right-[10px] w-[500px] object-contain z-[2]"
              />
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-1/2 flex justify-center pr-0 lg:pr-4 mt-4 lg:mt-0">

          {/* FORM CARD */}
          <div className="w-full max-w-[600px] rounded-[24px] md:rounded-[30px] border border-[#171717] bg-[#050505] px-5 md:px-8 py-6 md:py-5 flex flex-col">

            {/* TOP */}
            <div>
              <h2 className="text-[34px] md:text-[46px] font-bold leading-none tracking-[-2px]">
                Create your{" "}
                <span className="text-green-500">
                  account
                </span>
              </h2>

              <p className="mt-3 text-[14px] md:text-[16px]">
                Let's get you started with Pravazo.
              </p>
            </div>

            {/* FORM */}
            <form className="flex flex-col mt-7">

              {/* INPUT AREA */}
              <div className="space-y-4">

                {/* FULL NAME */}
                <div>
                  <label className="block text-[16px] tracking-[1px] mb-2">
                    FULL NAME
                  </label>

                  <div className="h-[52px] rounded-xl border border-[#181818] bg-[#0B0B0B] px-4 flex items-center">
                    <User
                      size={18}
                      className="text-green-500"
                    />

                    <input
                      type="text"
                      placeholder="Enter your full name"
                      className="w-full bg-transparent outline-none px-3 text-[16px] text-white"
                    />
                  </div>
                </div>

                {/* MOBILE */}
                <div>
                  <label className="block text-[16px] tracking-[1px] text-gray-400 mb-2">
                    MOBILE NUMBER
                  </label>

                  <div className="h-[52px] rounded-xl border border-[#181818] bg-[#0B0B0B] px-4 flex items-center">
                    <Phone
                      size={18}
                      className="text-green-500"
                    />

                    <input
                      type="text"
                      placeholder="Enter your mobile number"
                      className="w-full bg-transparent outline-none px-3 text-[16px] text-white"
                    />
                  </div>
                </div>

                {/* EMAIL */}
                <div>
                  <label className="block text-[16px] tracking-[1px]  mb-2">
                    EMAIL ADDRESS (OPTIONAL)
                  </label>

                  <div className="h-[52px] rounded-xl border border-[#181818] bg-[#0B0B0B] px-4 flex items-center">
                    <Mail
                      size={18}
                      className="text-green-500"
                    />

                    <input
                      type="email"
                      placeholder="Enter your email address"
                      className="w-full bg-transparent outline-none px-3 text-[15px]"
                    />
                  </div>
                </div>

                {/* PASSWORD */}
                <div>
                  <label className="block text-[16px] tracking-[1px] text-white mb-2">
                    PASSWORD
                  </label>

                  <div className="h-[52px] rounded-xl border border-[#181818] bg-[#0B0B0B] px-4 flex items-center">
                    <Lock
                      size={18}
                      className="text-green-500"
                    />

                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a password"
                      className="w-full bg-transparent outline-none px-3 text-[16px] text-white"
                    />

                    <button
                      type="button"
                      className="text-green-500 text-[14px]"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                {/* CONFIRM PASSWORD */}
                <div>
                  <label className="block text-[16px] tracking-[1px]  mb-2">
                    CONFIRM PASSWORD
                  </label>

                  <div className="h-[52px] rounded-xl border border-[#181818] bg-[#0B0B0B] px-4 flex items-center">
                    <Lock
                      size={18}
                      className="text-green-500"
                    />

                    <input
                      type={showConfirm ? "text" : "password"}
                      placeholder="Confirm your password"
                      className="w-full bg-transparent outline-none px-3 text-[16px] "
                    />

                    <button
                      type="button"
                      className="text-green-500 text-[14px]"
                      onClick={() =>
                        setShowConfirm(!showConfirm)
                      }
                    >
                      {showConfirm ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                {/* PASSWORD NOTE */}
                <div className="flex items-center gap-2 text-[16px]">
                  <ShieldCheck
                    size={14}
                    className="text-green-500"
                  />

                  Use 8+ characters with a mix of
                  letters, numbers & symbols
                </div>

                {/* TERMS */}
                <div className="flex items-start gap-3 text-[16px]">
                  <input
                    type="checkbox"
                    className="accent-green-500 mt-1"
                  />

                  <p className="leading-6">
                    I agree to the{" "}
                    <span className="text-green-500">
                      Terms of Service
                    </span>{" "}
                    and{" "}
                    <span className="text-green-500">
                      Privacy Policy
                    </span>
                  </p>
                </div>
              </div>

              {/* BOTTOM */}
              <div className="mt-5">

                {/* BUTTON */}
                <NavLink to="/selectRole">

                <button className="w-full h-[52px] rounded-xl bg-green-500 hover:bg-green-400 transition-all duration-300 text-black font-semibold text-[17px]">
                  Verify             
                </button>
                </NavLink>

                {/* LOGIN */}
                <p className="text-center  text-[16px] mt-4">
                  Already have an account?{" "}
                  <span className="text-green-500 cursor-pointer">
              <NavLink to="/login">Login</NavLink>
                  </span>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}

export default Signup;