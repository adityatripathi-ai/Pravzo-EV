import React from "react";
import { NavLink, Link } from "react-router-dom";
import bikeImg from "../../assets/bike.jpg";
import { FaBolt, FaShieldAlt,FaWallet, FaLock, FaMobileAlt } from "react-icons/fa";

const Login = () => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 text-white">

      {/* MAIN CONTAINER */}
      <div className="w-full max-w-[1700px] rounded-3xl overflow-hidden bg-[#050404] shadow-2xl grid grid-cols-1 lg:grid-cols-2">

        {/* LEFT SECTION */}
        <div className="relative overflow-hidden bg-[#000000] px-8 sm:px-12 lg:px-16 py-10 flex flex-col justify-between">

          {/* MAIN LEFT DARK FADE */}
          <div
            className="absolute left-30 top-0 w-[500px] h-full bg-gradient-to-r from-[#000000] via-[#000000f2] to-transparent z-10"
          ></div>

          {/* TOP DARK FADE */}
          <div
            className="absolute top-0 left-0 w-full h-[320px] bg-gradient-to-b from-black via-black/90 to-transparent z-10 "
          ></div>

          {/* EXTRA LEFT CORNER SHADOW */}
          <div
            className="absolute top-0 left-0 w-[280px] h-[280px] bg-black blur-[120px]  z-10 "
          ></div>

          {/* EXTRA IMAGE LEFT FADE */}
          <div
            className="absolute left-0 bottom-0 w-[420px] h-full bg-gradient-to-r from-black via-black/95 to-transparent z-10"
          ></div>

          {/* GREEN GLOW */}
          <div
            className="absolute bottom-10 right-10 w-[420px] h-[420px] bg-green-500/20 blur-[160px] rounded-full z-0"
          ></div>

          {/* LOGO */}
          <div className="relative top-[] mb-20 z-20 flex items-center gap-3">

            <div className="w-11 h-7 rounded-full bg-green-500 flex items-center justify-center">
              <span className="text-black font-bold text-lg">
                P
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-wide">
              pravazo
            </h1>
          </div>

          {/* CONTENT */}
          <div className="relative z-20 max-w-md mb-10">

            <p className="text-green-400 absolute top-[-40px] mb- text-base font-medium">
              Go Electric. Go Further.
            </p>

            <h2 className="text-5xl lg:text-6xl font-bold leading-[1.1] mb-6">
              Move Smarter.
              <br />
              Earn{" "}
              <span className="text-green-400">
                Better.
              </span>
            </h2>

            <p className=" text-base w-70 leading-8 mb-12">
              Rent electric scooters, complete rides,
              and grow your earnings with Pravazo.
            </p>

            {/* FEATURES */}
            <div className="space-y-7">

              {/* FEATURE 1 */}
              <div className="flex items-start gap-4">

                <div className="w-12 h-12 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center color-green text-green-400">
                   <FaBolt className="text-green-400 text-xl" />
                </div>

                <div className="">
                  <h4 className="font-semibold text-lg">
                    100% Electric
                  </h4>

                  <p className="text-sm">
                    Zero emissions, pure performance
                  </p>
                </div>
              </div>

              {/* FEATURE 2 */}
              <div className="flex items-start gap-4">

                <div className="w-12 h-12 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
                   <FaShieldAlt className="text-green-400 text-xl" />
                </div>

                <div>
                  <h4 className="font-semibold text-lg">
                    Safe & Reliable
                  </h4>

                  <p className="text-sm t">
                    Your safety is our top priority
                  </p>
                </div>
              </div>

              {/* FEATURE 3 */}
              <div className="flex items-start gap-4">

                <div className="w-12 h-12 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
                    <FaWallet className="text-green-400 text-xl" />
                </div>

                <div>
                  <h4 className="font-semibold text-lg">
                    Earn More
                  </h4>

                  <p className="text-sm ">
                    More rides, more earnings
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* BIKE IMAGE */}
          <img
            src={bikeImg}
            alt="bike"
            className="absolute bottom-[0px] right-[0px] w-[500px] object-contain z-0 opacity-95
             drop-shadow-[0px_0px_70px_rgba(34,197,94,0.45)]"
          />
        </div>

        {/* ================= RIGHT SECTION ================= */}
        <div className="flex items-center opacity-90 justify-center bg-black p-6 sm:p-10">

          {/* LOGIN CARD */}
          <div
            className="w-full max-w-xl bg-black  border border-white/5 rounded-[32px] p-10 sm:p-12 backdrop-blur-2xl shadow-[0px_0px_40px_rgba(0,0,0,0.5)]"
          >

            {/* HEADING */}
            <h2 className="text-4xl font-bold mb-3">
              Welcome back! 👋
            </h2>

            <p className=" mb-10 text-base">
              Login to your Pravazo rider account
            </p>

            {/* MOBILE */}
            <div className="mb-6">

              <label className="block font-[16px] mb-3 uppercase tracking-wider">
                Mobile Number
              </label>

              <div className="flex items-center text-white bg-[#101d19] border border-white/5 rounded-2xl px-5 py-4 focus-within:border-green-500 transition-all">

                <span className="text-green-400 mr-3 text-lg">
                  <FaMobileAlt className="text-green-400 text-lg" />
                </span>

                <input
                  type="text"
                  placeholder="Enter your mobile number"
                  className="bg-transparent w-full font-[16px] text-white outline-none text-base"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="mb-6">

              <label className="block font-[16px] text-white  mb-3 uppercase tracking-wider">
                Password
              </label>

              <div className="flex items-center bg-[#101d19] border border-white/5 rounded-2xl px-5 py-4 focus-within:border-green-500 transition-all">

                <span className="text-green-400 mr-3 text-lg">
                  <FaLock className="text-green-400 text-lg" />
                </span>

                <input
                  type="password"
                  placeholder="Enter your password"
                  className="bg-transparent font-[16px] w-full text-white outline-none"
                />

                <button className="text-green-400 font-[16px] text-sm">
                  Show
                </button>
              </div>
            </div>

            {/* OPTIONS */}
            <div className="flex items-center justify-between mb-10 font-[16px]">

              <label className="flex items-center gap-2 font-[16px]">

                <input
                  type="checkbox"
                  className="accent-green-500 font-[16px]"
                />

                Remember me
              </label>

              <button className="text-green-400 font-[16px] hover:text-green-300 transition-all">
               <NavLink to="/forgetPassword"> Forgot password?</NavLink>
              </button>
            </div>

            {/* BUTTON */}
            <button className="w-full bg-green-500 font-[16px] hover:bg-green-400 transition-all duration-300 text-black font-semibold py-4 rounded-2xl text-lg mb-10">
              <NavLink to="/selectRole">Continue →</NavLink>
            </button>

            {/* FOOTER */}
            <div className="text-center flex justify-center flex-col">
              
                <div className=" h-12 rounded-2xl border-green-500/20 flex items-center justify-center text-green-400">
                   <FaShieldAlt className="text-green-400 text-xl" />
                </div>
              

              <p className=" font-[16px]">
                Secure & trusted platform
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;