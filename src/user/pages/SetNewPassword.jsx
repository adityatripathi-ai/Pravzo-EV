import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import bikeImg from "../../assets/bike.jpg";
import pravzoLogo from "../../assets/pravzoLogo.jpg";

import {
  ArrowLeft,
  Lock,
 ShieldCheck,
  CheckCircle,
  Zap,
  Wallet,
} from "lucide-react";

const SetNewPassword = () => {
  const [showPassword, setShowPassword] = useState(false);

  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="h-screen w-full bg-black p-2 md:p-3 overflow-hidden text-white">

      <div className="h-full w-full overflow-hidden">

      

        {/* MAIN CONTAINER */}
        <div className="relative w-full h-[calc(100vh-16px)] rounded-[20px] md:rounded-[32px] border border-[#121212] bg-[#020202] overflow-hidden flex flex-col lg:flex-row px-4 md:px-8 py-4 md:py-6">

          {/* LEFT SIDE */}
          <div className="relative w-full lg:w-1/2 h-[300px] lg:h-full overflow-hidden pr-0 lg:pr-6">

            {/* MOBILE VIEW */}
            <div className="block lg:hidden relative w-full h-full">

              {/* LOGO */}
              <div className="flex items-center gap-3 relative z-30">
                <div className="w-16 h-16 rounded-full flex items-center justify-center">
                  <img
                    src={pravzoLogo}
                    alt="Logo"
                  />
                </div>

                <h1 className="text-[20px] font-semibold tracking-wide">
                  pravazo
                </h1>
              </div>

              {/* MOBILE BIKE */}
              <img
                src={bikeImg}
                alt="Bike"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[280px] object-contain z-[2]"
              />

              
              <div className="absolute bottom-[20px] left-1/2 -translate-x-1/2 w-[220px] h-[220px] rounded-full bg-green-500/20 blur-[90px]" />

             <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black z-[3]" />
            </div>
             <div className="hidden lg:block h-full">

              {/* LOGO */}
              <div className="flex items-center gap-3 relative z-30">
                <div className="w-20 h-20 rounded-full flex items-center justify-center">
                  <img
                    src={pravzoLogo}
                    alt="Logo"
                  />
                </div>

                <h1 className="text-[22px] font-semibold tracking-wide">
                  pravazo
                </h1>
              </div>

              {/* LEFT CONTENT */}
              <div className="relative z-20 mt-10">

                <h2 className="text-[68px] leading-[70px] font-bold tracking-[-4px]">
                  Move Smarter.
                  <br />
                  Earn{" "}
                  <span className="text-green-500">
                    Better.
                  </span>
                </h2>

                <p className="mt-5 text-[19px] leading-[32px]  max-w-[430px]">
                  Rent electric scooters, complete rides,
                  and grow your earnings with Pravazo.
                </p>

                {/* FEATURES */}
                <div className="mt-10 space-y-6">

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

                
                <div className="absolute bottom-[40px] right-[60px] w-[420px] h-[420px] rounded-full bg-green-500/20 blur-[130px]" />

               
                <div className="absolute top-0 left-0 w-full h-[180px] bg-gradient-to-b from-black via-black/80 to-transparent z-[5]" />

               
                <div className="absolute left-30 top-0 w-[500px] h-full bg-gradient-to-r from-[#000000] via-[#000000f2] to-transparent z-10" />

                
                <div className="absolute bottom-0 left-0 w-[420px] h-[420px] bg-black/50 blur-[70px] z-[4]" />

                {/* BIKE IMAGE */}
                <img
                  src={bikeImg}
                  alt="Bike"
                  className="absolute bottom-[-10px] right-[10px] w-[470px] object-contain z-[2]"
                />
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="w-full lg:w-1/2 flex justify-center items-center pr-0 lg:pr-4 mt-4 lg:mt-0 overflow-hidden">

            {/* FORM CARD */}
            <div className="w-full max-w-[600px] rounded-[24px] md:rounded-[30px] border border-[#171717] bg-[#050505] px-5 md:px-8 py-6 flex flex-col justify-center text-white overflow-hidden">
              <NavLink to="/login">

              <button className="flex items-center gap-2 text-white text-[16px] mb-8">
                <ArrowLeft size={18} />
                Back to Login
              </button>
              </NavLink>

              {/* ICON */}
              <div className="flex justify-center mb-5">
                <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                  <Lock
                    size={34}
                    className="text-green-500"
                  />
                </div>
              </div>

              {/* HEADING */}
              <div className="text-center">
                <h2 className="text-[38px] md:text-[50px] font-bold tracking-[-2px] text-white">
                  Set New{" "}
                  <span className="text-green-500">
                    Password
                  </span>
                </h2>

                <p className="mt-4  text-[16px] leading-7">
                  Your OTP has been verified.
                  <br />
                  Please set a new password for your account.
                </p>
              </div>

              {/* FORM */}
              <form className="mt-8 space-y-5">

                {/* PASSWORD */}
                <div>
                  <label className="block text-[16px] tracking-[1px] text-white mb-2">
                    NEW PASSWORD
                  </label>

                  <div className="h-[56px] rounded-xl border border-[#181818] bg-[#0B0B0B] px-4 flex items-center">
                    <Lock
                      size={18}
                      className="text-green-500"
                    />

                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter new password"
                      className="w-full bg-transparent outline-none px-3 text-[16px] text-white placeholder:text-gray-500"
                    />

                    <button
                      type="button"
                      className="text-green-500 text-[16px]"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>

                  {/* RULES */}
                  <div className="grid grid-cols-2 gap-y-3 mt-5 text-[16px] text-white">

                    <div className="flex items-center gap-2">
                      <CheckCircle
                        size={15}
                        className="text-green-500"
                      />
                      At least 8 characters
                    </div>

                    <div className="flex items-center gap-2">
                      <CheckCircle
                        size={15}
                        className="text-green-500"
                      />
                      1 uppercase letter
                    </div>

                    <div className="flex items-center gap-2">
                      <CheckCircle
                        size={15}
                        className="text-green-500"
                      />
                      1 special character
                    </div>

                    <div className="flex items-center gap-2">
                      <CheckCircle
                        size={15}
                        className="text-green-500"
                      />
                      1 number
                    </div>
                  </div>
                </div>

                {/* CONFIRM PASSWORD */}
                <div>
                  <label className="block text-[16px] tracking-[1px] text-white mb-2">
                    CONFIRM PASSWORD
                  </label>

                  <div className="h-[56px] rounded-xl border border-[#181818] bg-[#0B0B0B] px-4 flex items-center">
                    <Lock
                      size={18}
                      className="text-green-500"
                    />

                    <input
                      type={showConfirm ? "text" : "password"}
                      placeholder="Confirm new password"
                      className="w-full bg-transparent outline-none px-3 text-[16px] text-white"
                    />

                    <button
                      type="button"
                      className="text-green-500 text-[16px]"
                      onClick={() =>
                        setShowConfirm(!showConfirm)
                      }
                    >
                      {showConfirm ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                {/* BUTTON */}
                <NavLink to="/login">
                 <button className="w-full h-[56px] rounded-xl bg-green-500 hover:bg-green-400 transition-all duration-300 text-white font-semibold text-[16px] mt-3">
                  Continue →
                </button>
                </NavLink>

                {/* FOOTER */}
                <div className="pt-5 border-t border-[#141414] text-center">

                  <div className="flex justify-center mb-3">
                    <ShieldCheck
                      size={18}
                      className="text-green-500"
                    />
                  </div>

                  <p className=" text-[16px]">
                    Your password is safe with us.
                  </p>

                  <p className=" text-[16px] mt-4">
                    Remember your password?{" "}
                    <NavLink to="/login">
                   <span className="text-green-500 cursor-pointer">
                      Login
                    </span>
                    </NavLink>
                  </p>

                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SetNewPassword;