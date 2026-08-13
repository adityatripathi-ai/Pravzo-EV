import { useState } from "react";
import { NavLink } from "react-router-dom";
import AppLayout from "./AppLayout";
import Footer from "./Footer";
import NeedHelp from "./NeedHelp";
import bikeImg2 from "../../assets/BikeImg2.png";

import {
Users,
Check,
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
  Copy,
  Clock,
  Shield,
  RotateCcw,
  BadgeCheck,
  Info,
   Headphones,
  Wrench,
  ShieldCheck,
  FileCheck,
  ClipboardCheck,
  ArrowRight,
  Navigation,
  Clock3,
  CalendarDays,
  X,
} from "lucide-react";

const steps = [
    {
      id: 1,
      title: "Go to Pick-up Location",
      description:
        "Reach the pick-up location 10 minutes before the scheduled time.",
      icon: Bike,
    },
    {
      id: 2,
      title: "Inspect & Accept",
      description:
        "Inspect the vehicle and accept the ride in the app to start.",
      icon: FileCheck,
    },
    {
      id: 3,
      title: "Ride Safely",
      description:
        "Follow traffic rules and enjoy a safe and smooth ride.",
      icon: ShieldCheck,
    },
    {
      id: 4,
      title: "Return on Time",
      description:
        "Return the vehicle on time to avoid extra charges.",
      icon: ClipboardCheck,
    },
  ];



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




const ConfirmBooking = () => {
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
         {/* Progress Bar End */}

   {/* Confirm Booking Start */}
        <div className="rounded-2xl border border-green-500/20 overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-8 items-center p-5 md:p-8">
        
        {/* Left Section */}
        <div className="flex flex-col sm:flex-row gap-5">
          {/* Green Tick */}
          <div className="flex-shrink-0">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-green-500 flex items-center justify-center shadow-[0_0_40px_rgba(34,197,94,0.4)]">
              <CheckCircle2
                size={50}
                className="text-white"
                strokeWidth={2.5}
              />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <h2 className="text-2xl md:text-4xl font-bold text-white">
              Booking Confirmed!
            </h2>

            <p className="mt-2 text-gray-400 text-sm md:text-lg">
              Your ride is confirmed and ready to go.
            </p>

            {/* Booking Id */}
            <div className="mt-5">
              <p className="text-gray-500 text-sm mb-2">Booking ID</p>

              <div className="flex items-center gap-3">
                <div className="bg-[#0b1722] border border-green-500/20 rounded-xl px-5 py-3">
                  <span className="text-white text-lg font-semibold tracking-wide">
                    PRV250517100256
                  </span>
                </div>

                <button className="w-11 h-11 rounded-lg border border-gray-700 flex items-center justify-center text-gray-300 hover:bg-white/5">
                  <Copy size={18} />
                </button>
              </div>
            </div>

            <p className="mt-5 text-sm text-gray-400 leading-relaxed">
              A confirmation has been sent to
              <span className="text-white">
                {" "}
                rahulkumar@gmail.com
              </span>{" "}
              and
              <span className="text-white"> +91 98765 43210</span>
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="relative flex justify-center lg:justify-end">
          
          {/* Glow */}
          <div className="absolute w-64 h-64 bg-green-500/20 blur-[100px] rounded-full" />

          {/* Shield */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2">
            <svg
              width="260"
              height="260"
              viewBox="0 0 260 260"
              fill="none"
              className="opacity-90"
            >
              <path
                d="M130 20L220 60V130C220 190 180 225 130 240C80 225 40 190 40 130V60L130 20Z"
                stroke="#22c55e"
                strokeWidth="5"
                fill="rgba(34,197,94,0.08)"
              />
            </svg>
          </div>

          {/* Dots */}
          <div className="absolute left-10 top-10 w-2 h-2 bg-red-500 rounded-full" />
          <div className="absolute left-20 top-24 w-2 h-2 bg-yellow-500 rounded-full" />
          <div className="absolute left-36 top-14 w-2 h-2 bg-green-500 rounded-full" />
          <div className="absolute left-40 top-32 w-2 h-2 bg-blue-500 rounded-full" />

          {/* Scooter */}
          <img
            src="/images/scooter.png"
            alt="Scooter"
            className="relative z-10 w-[220px] md:w-[320px] object-contain"
          />
        </div>
      </div>
        </div>
    {/* Confirm Booking End */}

{/* Trip details Start */}
     <div className="rounded-2xl border border-green-500/10 mt-8 p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-semibold text-white mb-5">
        Trip Details
      </h2>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Map Section */}
        <div className="relative overflow-hidden rounded-2xl border border-green-500/10  min-h-[250px] md:min-h-[320px]">
          <img
            src="/images/map-bg.png"
            alt="map"
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />

          {/* Route */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 500 300"
          >
            <path
              d="M60 240 C120 250, 120 140, 190 160 S280 90, 340 110 S400 70, 450 60"
              fill="none"
              stroke="#22c55e"
              strokeWidth="4"
              strokeDasharray="8 8"
            />
          </svg>

          {/* Start Point */}
          <div className="absolute left-10 bottom-10">
            <div className="bg-green-500 rounded-full p-2">
              <MapPin className="text-white" size={24} />
            </div>
          </div>

          {/* End Point */}
          <div className="absolute right-10 top-10">
            <div className="bg-red-500 rounded-full p-2">
              <MapPin className="text-white" size={24} />
            </div>
          </div>

          {/* Scooter */}
          <div className="absolute left-[45%] top-[45%] -translate-x-1/2 -translate-y-1/2">
            <img
              src="/images/scooter.png"
              alt="scooter"
              className="w-14 md:w-20"
            />
          </div>
        </div>

        {/* Details Section */}
        <div className="rounded-2xl border border-green-500/10 p-5">
          {/* Pickup */}
          <div className="flex gap-3 mb-5">
            <div className="mt-1">
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>

            <div>
              <p className="text-green-500 text-sm font-medium">
                Pick-up Location
              </p>
              <p className="text-white mt-1">
                MG Road, Bangalore
              </p>
            </div>
          </div>

          {/* Drop */}
          <div className="flex gap-3 pb-5 border-b border-gray-800">
            <div className="mt-1">
              <div className="w-3 h-3 rounded-full bg-red-500" />
            </div>

            <div>
              <p className="text-red-500 text-sm font-medium">
                Drop-off Location
              </p>
              <p className="text-white mt-1">
                Koramangala, Bangalore
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-5 mt-6">
            <div className="flex gap-3">
              <Navigation
                size={18}
                className="text-green-500"
              />
              <div>
                <p className="text-gray-400 text-sm">
                  Distance
                </p>
                <p className="text-white font-medium">
                  8.4 km
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Clock3
                size={18}
                className="text-green-500"
              />
              <div>
                <p className="text-gray-400 text-sm">
                  Estimated Time
                </p>
                <p className="text-white font-medium">
                  18 min
                </p>
              </div>
            </div>

            <div>
              <p className="text-gray-400 text-sm">
                Plan
              </p>
              <p className="text-white font-medium">
                Weekly (7 days)
              </p>
            </div>

            <div className="flex gap-3">
              <CalendarDays
                size={18}
                className="text-green-500"
              />
              <div>
                <p className="text-gray-400 text-sm">
                  Start Date & Time
                </p>
                <p className="text-white font-medium">
                  17 May 2025, 10:00 AM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
{/* Trip details End */}

{/* What Next  Section Start */}
<div className="rounded-2xl border border-green-500/10  p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-semibold text-white mb-8">
        What's Next?
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <div
              key={step.id}
              className="relative flex flex-col items-center text-center"
            >
              {/* Arrow Desktop */}
              {index !== steps.length - 1 && (
                <div className="hidden xl:flex absolute top-8 -right-16 items-center gap-2 text-green-500">
                  <div className="w-16 border-t border-dashed border-green-500" />
                  <ArrowRight size={16} />
                </div>
              )}

              {/* Step Number */}
              <div className="absolute -top-3 bg-green-500 text-black text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                {step.id}
              </div>

              {/* Icon Circle */}
              <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-5">
                <Icon
                  size={34}
                  className="text-green-500"
                />
              </div>

              {/* Title */}
              <h3 className="text-white font-semibold text-lg mb-2">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Buttons */}
      <div className="flex flex-col justify-between sm:flex-row gap-4 mt-10">
        <div>

        <button className="px-6 py-3 rounded-xl border border-gray-700 text-white hover:bg-white/5 transition">
          ← Back to Home
        </button>
        </div>

        <div>

        <button className="px-6 py-3 mr-5 rounded-xl border border-gray-700 text-white hover:bg-white/5 transition">
          View Booking
        </button>

        <button className="px-6 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-black font-semibold transition">
          Download Invoice
        </button>
        </div>

      </div>
</div>
{/* What Next Section End */}


    </AppLayout>
  );
}


export default ConfirmBooking;





