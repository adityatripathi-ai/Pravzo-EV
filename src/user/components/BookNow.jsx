import { useState } from "react";
import AppShell from "./AppShell";
import { NavLink, Link } from "react-router-dom";
import Footer from "./Footer";

import bikeImg2 from "../../assets/BikeImg2.png";

import {
  Bike,
  Battery,
  Pencil,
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
  X,
} from "lucide-react";

const vehicle = {
  id: "x1",
  name: "Pravazo X1",
  price: "₹350",
  range: "120 km",
  speed: "70 km/h",
  battery: "4.2 kWh",
  image: bikeImg2,
};

const durations = [
  {
    id: "1day",
    label: "1 Day",
    price: "₹150",
  },
  {
    id: "3days",
    label: "3 Days",
    price: "₹400",
  },
  {
    id: "1week",
    label: "1 Week",
    price: "₹350",
  },
  {
    id: "2weeks",
    label: "2 Weeks",
    price: "₹650",
  },
  {
    id: "1month",
    label: "1 Month",
    price: "₹1200",
  },
];

const benefits = [
  {
    icon: RotateCcw,
    text: "Unlimited KM*",
  },
  {
    icon: Shield,
    text: "SOS Alert",
  },
  {
    icon: MapPin,
    text: "Geo-Fencing",
  },
  {
    icon: Zap,
    text: "Auto Shutdown",
  },
  {
    icon: BadgeCheck,
    text: "24/7 Support",
  },
  {
    icon: Shield,
    text: "Secure & Insured",
  },
];

const BookNow = () => {
  const [selectedDuration, setSelectedDuration] =
    useState("1week");

  return (
    <div className="relative bg-[#0f0f0f] min-h-screen text-white overflow-x-hidden before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.08),transparent_40%)] before:pointer-events-none">

      <AppShell sidebarFrom="md">

        <div className="flex  xl:flex-row min-w-0 w-full mb-40">

          {/* =========================
              LEFT SECTION
          ========================= */}
          <div className="flex-1 min-w-0 p-3 sm:p-4 md:p-6 pb-0">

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

            {/*
                VEHICLE + DETAILS */}
            <div className="grid grid-cols-1 xl:grid-cols-[420px_1fr] gap-6 mb-0">
              {/* VEHICLE CARD */}
            <div className=" border border-[#162233] rounded-2xl overflow-hidden text-white">
      {/* Header */}
      <div className="p-4">
        <h2 className="text-sm font-semibold mb-2">
          You Selected
        </h2>

        {/* Bike + Details */}
        <div className="relative min-h-[190px] rounded-2xl m-1 p-2">
          {/* Vehicle Name */}
          <div className="absolute top-1 right-2 text-right z-20">
            <h3 className="text-base font-semibold">
              Pravazo X1
            </h3>

            <div className="flex items-center justify-end gap-1 mt-1">
              <Zap
                size={10}
                fill="currentColor"
                className="text-[#32FF7E]"
              />
              <span className="text-[10px] text-[#32FF7E]">
                High Range
              </span>
            </div>
          </div>

          {/* Green Glow */}
          <div className="absolute left-5 bottom-5 w-36 h-10 bg-green-500/40 blur-2xl rounded-full" />

          {/* Bike */}
          <img
            src={bikeImg2}
            alt="Pravazo X1"
            className="absolute left-0 bottom-0 rounded-2xl  object-contain z-10"
          />
        </div>

        {/* Specs */}
        <div className="grid grid-cols-3 gap-2 mt-3">
          <div className="flex items-center gap-2">
            <Battery
              size={14}
              className="text-[#32FF7E]"
            />

            <div>
              <p className="text-[11px] font-medium">
                120 km
              </p>
              <p className="text-[9px] text-gray-400">
                Range
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Gauge
              size={14}
              className="text-gray-300"
            />

            <div>
              <p className="text-[11px] font-medium">
                70 km/h
              </p>
              <p className="text-[9px] text-gray-400">
                Top Speed
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Battery
              size={14}
              className="text-[#32FF7E]"
            />

            <div>
              <p className="text-[11px] font-medium">
                4.2 kWh
              </p>
              <p className="text-[9px] text-gray-400">
                Battery
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-[#162233] px-4 py-3 flex items-center justify-between">
        <div>
          <span className="text-3xl font-bold">
            ₹350
          </span>
          <span className="text-sm text-gray-400 ml-1">
            /week
          </span>
        </div>

        <button className="flex items-center gap-1 text-[#32FF7E] text-sm font-medium">
          Change Vehicle
          <Pencil size={14} />
        </button>
      </div>
    </div>

              {/* DETAILS */}
              <div className=" border border-[#1b2330] rounded-3xl p-6 shadow-[0_0_30px_rgba(0,0,0,0.35)]">

                {/* pickup */}
                <div className="mb-6">

                  <label className="block text-sm text-gray-400 mb-3">
                    Pick-up Location
                  </label>

                  <div className="flex items-center gap-3 border border-[#1f2937] rounded-2xl px-4 py-4">

                    <MapPin className="w-5 h-5 text-green-500 shrink-0" />

                    <input
                      type="text"
                      defaultValue="MG Road, Bangalore"
                      className="bg-transparent outline-none w-full text-white"
                    />
                  </div>
                </div>

                {/* date time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

                  <div>
                    <label className="block text-sm text-gray-400 mb-3">
                      Pick-up Date
                    </label>

                    <div className="flex items-center gap-3 border border-[#1f2937] rounded-2xl px-4 py-4">

                      <Calendar className="w-5 h-5 text-green-500 shrink-0" />

                      <input
                        type="text"
                        defaultValue="17 May 2025"
                        className="bg-transparent outline-none w-full text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-3">
                      Time
                    </label>

                    <div className="flex items-center gap-3  border border-[#1f2937] rounded-2xl px-4 py-4">

                      <Clock className="w-5 h-5 text-green-500 shrink-0" />

                      <input
                        type="text"
                        defaultValue="10:00 AM"
                        className="bg-transparent outline-none w-full text-white"
                      />
                    </div>
                  </div>

                </div>

                {/* duration */}
                <div>

                  <label className="block text-sm text-gray-400 mb-4">
                    Rental Duration
                  </label>

                  <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">

                    {durations.map((item) => {

                      const selected =
                        selectedDuration === item.id;

                      return (
                        <button
                          key={item.id}
                          onClick={() =>
                            setSelectedDuration(item.id)
                          }
                          className={`rounded-2xl p-4 transition-all border

                          ${
                            selected
                              ? "bg-green-500/10 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.15)]"
                              : "border-[#1f2937] hover:border-green-500"
                          }`}
                        >
                          <p className="text-white font-semibold">
                            {item.label}
                          </p>

                          <p className="text-green-400 text-sm mt-1">
                            {item.price}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

             </div>
          
         {/* =========================
              RIGHT SUMMARY
          ========================= */}
          <aside className="hidden xl:flex flex-col w-[340px] 2xl:w-[360px] shrink-0 border-l border-[#1b2330] p-5 md:p-6 sticky top-0 overflow-y-auto mb-[-30] hide-scroll">

            <div className="border border-[#1b2330] rounded-3xl overflow-hidden">

              <div className="p-5">

                <h3 className="font-bold text-xl mb-5">
                  Booking Summary
                </h3>

                <div className="flex items-center gap-4 pb-5 border-b border-[#1b2330]">

                  <img
                    src={vehicle.image}
                    alt=""
                    className="w-24 h-24 rounded-2xl object-cover bg-[#111827]"
                  />

                  <div>
                    <h4 className="font-bold text-lg">
                      {vehicle.name}
                    </h4>

                    <p className="text-green-400 mt-1">
                      ₹350 /week
                    </p>
                  </div>
                </div>

                <div className="space-y-4 py-5 border-b border-[#1b2330]">

                  <div className="flex justify-between">
                    <span className="text-gray-400">
                      Duration
                    </span>

                    <span>1 Week</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-400">
                      Pickup
                    </span>

                    <span>MG Road</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-400">
                      Date
                    </span>

                    <span>17 May</span>
                  </div>

                </div>

                <div className="space-y-4 py-5 border-b border-[#1b2330]">

                  <div className="flex justify-between">
                    <span className="text-gray-400">
                      Subtotal
                    </span>

                    <span>₹350</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-400">
                      Platform Fee
                    </span>

                    <span>₹50</span>
                  </div>

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>

                    <span className="text-green-400">
                      ₹400
                    </span>
                  </div>

                </div>
                <NavLink to="/verify">

                <button className="w-full bg-green-500 hover:bg-green-400 text-black font-bold py-4 rounded-2xl mt-5 transition-all duration-300 shadow-[0_0_20px_rgba(34,197,94,0.35)]">
                  Continue to Verify
                </button>
                </NavLink>

              </div>
            </div>
          </aside>

        </div>
          

{/* ======================================
    SOS ALERT + FEATURES 
====================================== */}
<div className="grid xl:grid-cols-[1.7fr_1fr] gap-5 mb-8 -mt-40 z-10">

  {/* LEFT SOS PANEL */}
  <div className=" border border-[#1b2330] rounded-3xl p-5">

    <div className="flex items-center justify-between mb-5">
      <h3 className="text-xl font-bold">
        SOS Alert & Geo-Fencing
      </h3>

      <button className="text-sm text-gray-400 hover:text-white">
        Learn More
      </button>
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
            src={vehicle.image}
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

  {/* RIGHT FEATURES */}
  <div className=" border flex items-center justify-center flex-col border-[#1b2330] rounded-3xl p-5">

    <h3 className="text-xl font-bold mb-5">
      Features you get with every booking
    </h3>

    <div className="grid grid-cols-3 gap-3">

      {benefits.map(({ icon: Icon, text }) => (
        <div
          key={text}
          className=" border border-[#1f2937] rounded-2xl p-5 flex flex-col items-center justify-center text-center min-h-[130px]"
        >
          <Icon className="w-8 h-8 text-green-500 mb-3" />

          <p className="text-sm text-white font-medium">
            {text}
          </p>
        </div>
      ))}

    </div>

  </div>

</div>
        <Footer />

      </AppShell>
    </div>
  );
};

export default BookNow; 