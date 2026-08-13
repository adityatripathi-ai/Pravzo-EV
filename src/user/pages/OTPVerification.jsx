import React from "react";
import { NavLink } from "react-router-dom";
import bikeImg from "../../assets/bike.jpg";
import { ArrowLeft, Smartphone, Lock, Shield, 
  ArrowRight } from "lucide-react";
import { FaBolt, FaShieldAlt,FaWallet, FaLock, FaMobileAlt } from "react-icons/fa";

const OTPVerification = () => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 text-white">

      {/* MAIN CONTAINER */}
      <div className="w-full max-w-[1700px] rounded-3xl overflow-hidden bg-[#050404] shadow-2xl grid grid-cols-1 lg:grid-cols-2">

       {/* LEFT SECTION */}
        <div className="relative overflow-hidden bg-[#000000] px-8 sm:px-12 lg:px-16 py-10 flex flex-col justify-between">

         
          <div
            className="absolute left-30 top-0 w-[500px] h-full bg-gradient-to-r from-[#000000] via-[#000000f2] to-transparent z-10"
          ></div>

         
          <div
            className="absolute top-0  left-0 w-full h-[320px] bg-gradient-to-b from-black via-black/90 to-transparent z-10"
          ></div>

          {/* EXTRA LEFT CORNER SHADOW */}
          <div
            className="absolute top-0 left-0 w-[280px] h-[280px] bg-black blur-[120px] z-10"
          ></div>

          {/* EXTRA IMAGE LEFT FADE */}
          <div
            className="absolute left-0 bottom-0 w-[420px] h-full bg-gradient-to-r from-black via-black/95 to-transparent z-10
            "
          ></div>

          {/* GREEN GLOW */}
          <div
            className=" absolute bottom-10 right-10 w-[420px] h-[420px] bg-green-500/20 blur-[160px] rounded-full
              z-0
            "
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
            className="absolute  bottom-[0px] right-[0px] w-[500px] object-contain z-0 opacity-95 drop-shadow-[0px_0px_70px_rgba(34,197,94,0.45)]
            "
          />
        </div>

        {/* ================= RIGHT SECTION ================= */}
        <div className="flex items-center opacity-90 justify-center bg-black p-6 sm:p-10">

         {/* OTP Card */}

        <div className="w-full lg:w-[500px] bg-[#000000] border border-gray-800 rounded-3xl p-6 md:p-10">

          <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center">

            <Shield className="text-green-400"/>

          </div>


          <h2 className="text-3xl font-bold mt-6">
            Verify your number
          </h2>

          <p className=" mt-3">
            We've sent a 6-digit OTP to
          </p>

          <div className="flex gap-2 mt-2 items-center">
            <span>
              +91 98765 43210
            </span>

            <button className="text-green-400 text-sm">
              Change
            </button>
          </div>


          {/* OTP Inputs */}

          <div className="mt-8">

            <p className=" text-sm mb-4">
              ENTER OTP
            </p>

            <div className="flex justify-between gap-2">

              {[...Array(6)].map((_, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  className="
                  w-11
                  h-14
                  md:w-14
                  md:h-16
                  rounded-xl
                  bg-[#0d1725]
                  border
                  border-gray-700
                  text-center
                  text-xl
                  focus:outline-none
                  focus:border-green-500
                  "
                />
              ))}

            </div>

          </div>


          {/* OTP Timer */}

          <div className="flex items-center gap-2 mt-6 text-sm ">

            <Shield
              size={16}
              className="text-green-400"
            />

            Your OTP is valid for

            <span className="text-green-400">
              2:00 minutes
            </span>

          </div>


          {/* Button */}
        <NavLink to="/selectRole">
        <button
            className="w-full mt-8 bg-green-500 hover:bg-green-600 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
          >
            Verify & Continue

            <ArrowRight size={18}/>
          </button>
        </NavLink>


          {/* Resend */}

          <div className="text-center mt-6  text-sm">

            Didn't receive the code?

            <span className="text-green-400 ml-2 cursor-pointer">
              Resend OTP (00:25)
            </span>

          </div>


          {/* Security Card */}

          <div className=" rounded-xl p-4 flex gap-3 mt-8">

            <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">

              <Shield
                size={18}
                className="text-green-400"
              />

            </div>

            <div>

              <h3 className="font-semibold">
                Secure & Trusted
              </h3>

              <p className="text-sm  mt-1">
                We never share your number with anyone.
                Your data is 100% secure.
              </p>

            </div>

          </div>

        </div>
        </div>
      </div>
    </div>
  );
};

export default OTPVerification;