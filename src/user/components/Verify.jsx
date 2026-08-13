import { useState } from "react";
import { NavLink } from "react-router-dom";
import AppLayout from "./AppLayout";
import Footer from "./Footer";
import NeedHelp from "./NeedHelp";
import bikeImg2 from "../../assets/BikeImg2.png";

import {
Users,
  Bike,
  FileText,
  CheckCircle,
  UserCheck,
  CreditCard,
  CheckCircle2,
  Heart,
  Gauge,
  Zap,
  BatteryCharging,
  MapPin,
  Calendar,
  Clock,
  Shield,
  RotateCcw,
  BadgeCheck,
  Info,
   Headphones,
  Wrench,
  ShieldCheck,
  X,
} from "lucide-react";





const bookingSummary = [
  ["Plan", "Weekly"],
  ["Duration", "7 Days"],
  ["Pickup", "18 May 2025, 10:00 AM"],
  ["Drop-off", "25 May 2025, 10:00 AM"],
  ["Pickup Location", "MG Road, Bangalore"],
  ["Drop-off Location", "MG Road, Bangalore"],
];


function AgreementSidePanel() {
  return (
    <div className="flex flex-col text-[16px] text-white">
      <h3 className="font-bold text-[16px] text-white mb-4 hidden xl:block">
        Booking Summary
      </h3>

      <div className="bg-[#0f0f0f] rounded-xl sm:rounded-2xl border border-[#1f1f1f] overflow-hidden">
        <img
          src={bikeImg2}
          alt="Pravazo X1"
          className="w-full h-[100px] object-cover"
        />
        <div className="p-4">
          <h4 className="font-bold text-[16px] text-white">Pravazo X1</h4>
          <div className="flex flex-wrap gap-3 mt-2 text-[16px] text-white">
            <span className="flex items-center gap-1">
              <Gauge className="w-3.5 h-3.5 text-green-500" />
              120 km
            </span>
            <span className="flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-green-500" />
              70 km/h
            </span>
          </div>
          <ul className="mt-4 space-y-3">
            {bookingSummary.map(([label, value]) => (
              <li
                key={label}
                className="flex justify-between gap-3 items-start pb-2 border-b border-[#1a1a1a] last:border-0 last:pb-0"
              >
                <span className="text-white shrink-0">{label}</span>
                <span className="text-right font-medium text-white leading-snug max-w-[58%]">
                  {value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4 bg-[#0f0f0f] rounded-xl sm:rounded-2xl border border-[#1f1f1f] p-4 space-y-3">
        <p className="text-[16px] text-white font-semibold">Price Details</p>
        <div className="flex justify-between text-[16px] text-white">
          <span>Base Fare</span>
          <span className="font-medium">₹350.00</span>
        </div>
        <div className="h-px bg-[#1f1f1f]" />
        <div className="flex justify-between font-bold text-[16px]">
          <span className="text-white">Total Amount</span>
          <span className="text-green-500">₹350.00</span>
        </div>
        <div className="flex items-start gap-2 bg-[#111] border border-[#1f1f1f] rounded-xl p-3 mt-1">
          <Info className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-[16px] text-white">
              Security deposit (refundable)
            </p>
            <p className="font-bold text-green-500 text-[16px]">₹3,000.00</p>
          </div>
        </div>
      </div>

      <NeedHelp />

      <p className="mt-4 flex items-center gap-2 text-[16px] text-white leading-snug">
        <ShieldCheck className="w-4 h-4 text-green-500 shrink-0" />
        All agreements are legally binding and secured by Pravazo.
      </p>
    </div>
  );
}




const Verify = () => {
  const [activeTab, setActiveTab] = useState("Agreement");
  const [agreed, setAgreed] = useState(false);

  return (
    <AppLayout
      rightPanel={<AgreementSidePanel />}
      mobilePanelTitle="Booking Summary"
    >
    
      {/* Progress Bar */}
       <div className="mb-8">
  <div className="border-[#1f1f1f] border border-[#1f1f1f] rounded-3xl px-4 sm:px-6 py-5 shadow-[0_0_25px_rgba(0,0,0,0.35)]">

    <div className="flex items-center justify-between gap-2 overflow-x-auto hide-scroll">

      {/* STEP 1 */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="w-12 h-12 rounded-full bg-green-500/20 border border-green-500 flex items-center justify-center">
          <Bike className="w-5 h-5 text-green-400" />
        </div>

        <div>
          <p className="text-xs text-gray-400">1</p>
          <p className="text-sm font-semibold text-white">
            Select Vehicle
          </p>
        </div>
      </div>

      <div className="h-[2px] flex-1 min-w-[50px] bg-gradient-to-r from-green-500/80 to-[#1f2937]" />

      {/* STEP 2 */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="w-12 h-12 rounded-full bg-[#10151d] border border-[#29303d] flex items-center justify-center">
          <UserCheck className="w-5 h-5 text-white" />
        </div>

        <div>
          <p className="text-xs text-gray-400">2</p>
          <p className="text-sm font-semibold text-white">
            Verify Details
          </p>
        </div>
      </div>

      <div className="h-[2px] flex-1 min-w-[50px] bg-[#1f2937]" />

      {/* STEP 3 */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="w-12 h-12 rounded-full bg-[#10151d] border border-[#29303d] flex items-center justify-center">
          <CheckCircle2 className="w-5 h-5 text-white" />
        </div>

        <div>
          <p className="text-xs text-gray-400">3</p>
          <p className="text-sm font-semibold text-white">
            Agreement
          </p>
        </div>
      </div>

      <div className="h-[2px] flex-1 min-w-[50px] bg-[#1f2937]" />

      {/* STEP 4 */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="w-12 h-12 rounded-full bg-[#10151d] border border-[#29303d] flex items-center justify-center">
          <CreditCard className="w-5 h-5 text-white" />
        </div>

        <div>
          <p className="text-xs text-gray-400">4</p>
          <p className="text-sm font-semibold text-white">
            Payment
          </p>
        </div>
      </div>

      <div className="h-[2px] flex-1 min-w-[50px] bg-[#1f2937]" />

      {/* STEP 5 */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="w-12 h-12 rounded-full bg-[#10151d] border border-[#29303d] flex items-center justify-center">
          <CheckCircle2 className="w-5 h-5 text-white" />
        </div>

        <div>
          <p className="text-xs text-gray-400">5</p>
          <p className="text-sm font-semibold text-white">
            Confirm
          </p>
        </div>
      </div>

    </div>
  </div>
</div>

{/* progressbar end */}

{/* VERIFY AND DETAILS */}
<div className=" border border-[#1f1f1f] rounded-3xl p-6 mb-6">

  {/* Heading */}
  <div className="mb-6">
    <h2 className="text-2xl font-bold text-white">
      Verify & Details
    </h2>

    <p className="text-gray-400 text-sm mt-1">
      Please provide your details to continue.
    </p>
  </div>

  {/* Main Grid */}
  <div className="grid lg:grid-cols-2 gap-6">

    {/* ======================================
        LEFT SIDE
    ====================================== */}
    <div>

      <h3 className="text-white font-semibold mb-4">
        Rider Details
      </h3>

      <div className="space-y-3">

        <div className=" border border-[#1f2937] rounded-xl p-4">
  <span className="text-xs text-gray-400 mb-1 block">
    Full Name
  </span>

  <span className="text-white block">
    Rahul Kumar
  </span>
</div>

        <div className=" border border-[#1f2937] rounded-xl p-4">
          <p className="text-xs text-gray-400 mb-1">
            Mobile Number
          </p>

          <p className="text-white">
            +91 98765 43210
          </p>
        </div>

        <div className=" border border-[#1f2937] rounded-xl p-4">
          <p className="text-xs text-gray-400 mb-1">
            Email Address
          </p>

          <p className="text-white">
            rahulkumar@gmail.com
          </p>
        </div>

      </div>

      {/* ID PROOF */}
      <div className="mt-6">

        <h3 className="text-white font-semibold mb-3">
          ID Proof
        </h3>

        <div className=" border border-green-500/20 rounded-xl px-4 py-3 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">

              <FileText className="w-5 h-5 text-green-400" />

            </div>

            <span className="text-white">
              Driving License
            </span>

          </div>

          <div className="flex items-center gap-2 text-green-400">

            <span className="text-sm font-medium">
              Verified
            </span>

            <CheckCircle className="w-4 h-4" />

          </div>

        </div>

      </div>

    </div>

    {/* ======================================
        RIGHT SIDE
    ====================================== */}
    <div>

      {/* License Details */}
      <h3 className="text-white font-semibold mb-4">
        License Details
      </h3>

      <div className="space-y-3 mb-6">

        <div className=" border border-[#1f2937] rounded-xl p-4">

          <p className="text-xs text-gray-400 mb-1">
            License Number
          </p>

          <div className="flex items-center justify-between">

            <p className="text-white">
              KA02 20201234567
            </p>

            <span className="text-green-400 text-sm">
              Verified ✓
            </span>

          </div>

        </div>

        <div className=" border border-[#1f2937] rounded-xl p-4">

          <p className="text-xs text-gray-400 mb-1">
            Valid Till
          </p>

          <p className="text-white">
            24 Dec 2028
          </p>

        </div>

      </div>

      {/* Emergency Contact */}
      <h3 className="text-white font-semibold mb-4">
        Emergency Contact
      </h3>

      <div className="space-y-3">

        <div className=" border-[#1f2937] rounded-xl p-4">

          <p className="text-xs text-gray-400 mb-1">
            Contact Name
          </p>

          <p className="text-white">
            Suresh Kumar
          </p>

        </div>

        <div className=" border border-[#1f2937] rounded-xl p-4">

          <p className="text-xs text-gray-400 mb-1">
            Contact Number
          </p>

          <p className="text-white">
            +91 98765 43211
          </p>

        </div>

      </div>

    </div>

  </div>

  {/* Security Message */}
  <div className="mt-6 flex items-center justify-center gap-2 text-green-400 text-sm">

    <Shield className="w-4 h-4" />

    <span>
      Your information is safe and encrypted with us.
    </span>

  </div>

</div>

{/* VERIFY AND DETAILS END */}

       {/*  SOS PANEL */}
        <div className=" border border-[#1b2330] rounded-3xl p-5">
      
          <div className="flex items-center  mb-5">
            <h3 className="text-xl font-bold">
              You're Proctected with Geo-Fenching <br />
              <p className="text-sm font-bold">We use smart boundaries to keep you safe</p>
            </h3> 
      
            
          </div>
      
          <div className="grid lg:grid-cols-[320px_1fr] gap-4">
      
            {/* MAP SIDE */}
            <div className="relative rounded-3xl overflow-hidden border border-[#1f2937]  min-h-[320px]">
      
              <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(34,197,94,0.18),transparent_70%)]" />
      
              <div className="absolute inset-0 flex items-center justify-center">
      
                <div className="absolute w-[240px] h-[240px] rounded-full border border-green-500/40" />
                <div className="absolute w-[180px] h-[180px] rounded-full border border-green-500/50" />
                <div className="absolute w-[120px] h-[120px] rounded-full border border-green-500/70" />
      
                <MapPin className="w-12 h-12 text-green-500 absolute top-12" />
      
                <img
                  src=""
                  alt=""
                  className="h-[150px] object-contain z-10"
                />
      
                <div className="absolute bottom-4 bg-black/80 px-4 py-2 rounded-xl border border-green-500/30">
                  <p className="text-green-400 font-medium text-sm">
                    You are within safe zone
                  </p>
                </div>
      
              </div>
            </div>
      
            {/* ALERT CARDS */}
            <div className="space-y-4">
      
              {/* CARD 1 */}
              <div className=" border border-green-500/20 rounded-2xl p-5 min-h-[100px] flex gap-4">
      
                <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-green-500" />
                </div>
      
                <div className="flex-1">
                  <h4 className="font-semibold text-green-400">
                    You are within the safe zone
                  </h4>
      
                  <p className="text-gray-400 text-sm mt-1">
                    Ride worry-free. Current location is inside
                    allowed area.
                  </p>
                </div>
      
                <div className="w-10 h-10 rounded-full border border-green-500 flex items-center justify-center">
                  ✓
                </div>
              </div>
      
              {/* CARD 2 */}
              <div className=" border border-yellow-500/20 rounded-2xl p-4 flex gap-4">
      
                <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                  ⚠️
                </div>
      
                <div className="flex-1">
                  <h4 className="font-semibold text-yellow-400">
                    Cross the limit? 3 Warnings
                  </h4>
      
                  <p className="text-gray-400 text-sm mt-1">
                    You will receive 3 warning notifications.
                  </p>
                </div>
      
                <div className="w-10 h-10 rounded-full border border-yellow-500 text-yellow-400 flex items-center justify-center font-bold">
                  3
                </div>
              </div>
      
              {/* CARD 3 */}
              <div className=" border border-red-500/20 rounded-2xl p-4 flex gap-4">
      
                <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center">
                  🚨
                </div>
      
                <div className="flex-1">
                  <h4 className="font-semibold text-red-400">
                    Limit Crossed? Vehicle Shutdown
                  </h4>
      
                  <p className="text-gray-400 text-sm mt-1">
                    After 3 warnings, vehicle automatically
                    shuts down.
                  </p>
                </div>
      
                <div className="w-10 h-10 rounded-full border border-red-500 text-red-400 flex items-center justify-center">
                  ⏻
                </div>
              </div>
      
            </div>
      
          </div>
        </div>
          {/*  SOS PANEL END */}


{/* Included in your booking section */}
  <div className="mt-6  rounded-xl border border-gray-800 p-4">
  <h3 className="text-white text-lg font-semibold mb-4">
    Included in your booking
  </h3>

  <div className="grid grid-cols-5 gap-3">
    <div className="flex items-center gap-3  border border-gray-700 rounded-lg p-3">
      <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-500/10">
        <Bike className="w-5 h-5 text-green-400" />
      </div>
      <div>
        <p className="text-xs text-gray-400">Vehicle</p>
        <p className="text-sm text-white">Pravazo X1</p>
      </div>
    </div>

    <div className="flex items-center gap-3  border border-gray-700 rounded-lg p-3">
      <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-500/10">
        <Shield className="w-5 h-5 text-green-400" />
      </div>
      <div>
        <p className="text-xs text-gray-400">Helmet</p>
        <p className="text-sm text-white">Included</p>
      </div>
    </div>

    <div className="flex items-center gap-3  border border-gray-700 rounded-lg p-3">
      <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-500/10">
        <ShieldCheck className="w-5 h-5 text-green-400" />
      </div>
      <div>
        <p className="text-xs text-gray-400">Insurance</p>
        <p className="text-sm text-white">₹10.00</p>
      </div>
    </div>

    <div className="flex items-center gap-3  border border-gray-700 rounded-lg p-3">
      <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-500/10">
        <Headphones className="w-5 h-5 text-green-400" />
      </div>
      <div>
        <p className="text-xs text-gray-400">24/7 Support</p>
        <p className="text-sm text-white">Included</p>
      </div>
    </div>

    <div className="flex items-center gap-3  border border-gray-700 rounded-lg p-3">
      <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-500/10">
        <Wrench className="w-5 h-5 text-green-400" />
      </div>
      <div>
        <p className="text-xs text-gray-400">Roadside Assistance</p>
        <p className="text-sm text-white">Included</p>
      </div>
    </div>
  </div>

  <div className="flex items-center justify-between mt-6">
    <button className="px-6 py-3 rounded-lg border border-gray-700 text-white hover:bg-gray-800 transition">
      ← Back
    </button>


    <NavLink to="/payment">
    <button className="px-8 py-3 rounded-lg bg-green-500 text-black font-medium hover:bg-green-400 transition">
      Continue to Payment →
    </button>
    </NavLink>
  </div>
</div>

{/* Included in your booking section END */}


{/* Last Section */}
<div className="mt-6 grid grid-cols-3 gap-4">
  <div className="flex items-center gap-3  border border-gray-800 rounded-xl p-4">
    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-500/10">
      <ShieldCheck className="w-5 h-5 text-green-400" />
    </div>
    <div>
      <h4 className="text-white text-sm font-medium">
        100% Secure Payments
      </h4>
      <p className="text-xs text-gray-400">
        Your payments are safe with bank-grade security.
      </p>
    </div>
  </div>

  <div className="flex items-center gap-3  border border-gray-800 rounded-xl p-4">
    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-500/10">
      <Users className="w-5 h-5 text-green-400" />
    </div>
    <div>
      <h4 className="text-white text-sm font-medium">
        Trusted by Riders
      </h4>
      <p className="text-xs text-gray-400">
        Join 10K+ happy riders across India.
      </p>
    </div>
  </div>

  <div className="flex items-center gap-3  border border-gray-800 rounded-xl p-4">
    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-500/10">
      <Headphones className="w-5 h-5 text-green-400" />
    </div>
    <div>
      <h4 className="text-white text-sm font-medium">
        24/7 Support
      </h4>
      <p className="text-xs text-gray-400">
        Our support team is always here to help.
      </p>
    </div>
  </div>
</div>
{/* Last Section END*/}


    </AppLayout>
  );
}


export default Verify;





