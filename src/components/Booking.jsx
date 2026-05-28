import { useState, useRef } from "react";
import Sidebar from "./Sidebar";
import heroImg from "../assets/BikeImg2.png";
import bikeImg1 from "../assets/bike.jpg";
import bikeImg2 from "../assets/BikeImg2.png";
import {
  Bell,
  User,
  ChevronDown,
  ChevronsLeft,
  ChevronsRight,
  Heart,
  Menu,
  X,
  Calendar,
  Clock,
  MapPin,
  Gauge,
  Zap,
  Shield,
  RotateCcw,
  BadgeCheck,
} from "lucide-react";

const vehicles = [
  {
    id: "x1",
    name: "Pravazo X1",
    price: "₹350 /week",
    range: "120 km",
    speed: "70 km/h",
    image: bikeImg2,
  },
  {
    id: "nex",
    name: "Pravazo NEX",
    price: "₹300 /week",
    range: "100 km",
    speed: "60 km/h",
    image: bikeImg1,
    imagePosition: "object-left",
  },
  {
    id: "go",
    name: "Pravazo Go",
    price: "₹250 /week",
    range: "80 km",
    speed: "50 km/h",
    image: bikeImg1,
    imagePosition: "object-left",
  },
  {
    id: "elite",
    name: "Pravazo Elite",
    price: "₹400 /week",
    range: "140 km",
    speed: "75 km/h",
    image: bikeImg2,
    imagePosition: "object-left",
  },
];

const plans = [
  { id: "weekly", label: "Weekly", price: "₹350", period: "/week", save: null },
  {
    id: "2weeks",
    label: "2 Weeks",
    price: "₹650",
    period: "/2 weeks",
    save: "Save 7%",
  },
  {
    id: "monthly",
    label: "Monthly",
    price: "₹1,200",
    period: "/month",
    save: "Save 14%",
  },
];

const benefits = [
  { icon: Shield, text: "Zero Security Deposit" },
  { icon: RotateCcw, text: "Free Cancellation" },
  { icon: BadgeCheck, text: "Rider Protection" },
];

const Booking = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState("x1");
  const [selectedPlan, setSelectedPlan] = useState("weekly");
  const [differentDropoff, setDifferentDropoff] = useState(false);
  const [liked, setLiked] = useState({});
  const vehicleScrollRef = useRef(null);

  const toggleLike = (id) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollVehiclesRight = () => {
    vehicleScrollRef.current?.scrollBy({ left: 280, behavior: "smooth" });
  };

  const scrollVehiclesLeft = () => {
    vehicleScrollRef.current?.scrollBy({ left: -280, behavior: "smooth" });
  };

  const vehicle = vehicles.find((v) => v.id === selectedVehicle) ?? vehicles[0];
  const plan = plans.find((p) => p.id === selectedPlan) ?? plans[0];

  return (
    <div className="bg-[#070707] min-h-screen text-white flex flex-col lg:flex-row overflow-x-hidden">
      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen w-[280px] bg-[#0a0a0a] p-5 z-50 transition-transform duration-300 overflow-hidden
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:hidden`}
      >
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="mb-4"
          aria-label="Close menu"
        >
          <X />
        </button>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden
        />
      )}

      {/* Desktop Sidebar */}
      <div className="hidden lg:block fixed top-0 left-0 h-screen w-[260px] shrink-0 p-5 border-r border-[#1f1f1f] overflow-hidden bg-[#070707] z-30">
        <Sidebar />
      </div>

      {/* Center + Right wrapper */}
      <div className="flex-1 flex flex-col xl:flex-row min-w-0 w-full lg:ml-[260px]">
        {/* Main booking content */}
        <div className="flex-1 min-w-0 p-3 sm:p-4 md:p-6 pb-[calc(5rem+env(safe-area-inset-bottom))] xl:pb-6 text-[16px] text-white">
          {/* Header */}
          <div className="flex justify-between items-start sm:items-center mb-4 sm:mb-6 gap-2 sm:gap-3">
            <div className="flex gap-2 sm:gap-3 items-center min-w-0 flex-1">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden shrink-0 p-1.5 -ml-1 rounded-lg hover:bg-[#111]"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5 text-white" />
              </button>
              <div className="min-w-0">
                <h2 className="font-bold text-[16px] leading-snug text-white">
                  Hello, Rider! 👋
                </h2>
                <p className="text-[16px] text-white line-clamp-2 sm:line-clamp-1">
                  Ready to ride and earn today?
                </p>
              </div>
            </div>

            <div className="flex gap-2 sm:gap-3 items-center shrink-0">
              <button
                type="button"
                className="relative p-2 rounded-full bg-[#111] hover:bg-[#1a1a1a]"
                aria-label="Notifications"
              >
                <Bell className="text-green-500 w-4 h-4 sm:w-5 sm:h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full" />
              </button>
              <button
                type="button"
                className="flex items-center gap-1.5 sm:gap-2 bg-[#111] px-2 sm:px-3 py-1.5 sm:py-2 rounded-full text-[16px]"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-green-500" />
                </div>
                <span className="hidden sm:inline font-medium text-white">Rider</span>
                <span className="hidden lg:inline text-green-500 text-[16px]">
                  View Profile
                </span>
                <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white hidden sm:block" />
              </button>
            </div>
          </div>

          {/* Hero */}
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[140px] sm:min-h-[180px] md:min-h-[200px] mb-6 sm:mb-8">
            <img
              src={heroImg}
              alt=""
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b0e14]/95 via-[#0b0e14]/70 to-[#0b0e14]/40" />
            <div className="relative z-10 p-5 sm:p-6 md:p-8">
              <h1 className="text-[16px] font-bold text-white">Bookings</h1>
              <p className="mt-2 text-[16px] text-white max-w-md">
                Choose your ride, plan your dates, and hit the road in minutes.
              </p>
            </div>
          </div>

          {/* Step 1: Select Vehicle */}
          <section className="mb-6 sm:mb-8">
            <h2 className="flex items-center gap-2 font-bold text-[16px] text-white mb-3 sm:mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500 text-black text-[16px] font-bold shrink-0">
                1
              </span>
              Select Vehicle
            </h2>
            <div className="relative">
              <div
                ref={vehicleScrollRef}
                className="flex gap-3 sm:gap-4 overflow-x-auto pb-2 pl-8 pr-14 hide-scroll snap-x snap-mandatory md:grid md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-4 md:overflow-visible md:pb-0 md:pl-0 md:pr-0"
              >
                {vehicles.map((v) => {
                  const selected = selectedVehicle === v.id;
                  return (
                    <div
                      key={v.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedVehicle(v.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedVehicle(v.id);
                        }
                      }}
                      className={`relative shrink-0 w-[min(100%,260px)] sm:w-[240px] md:w-auto snap-start text-left rounded-xl sm:rounded-2xl p-3 sm:p-4 border-2 transition-colors bg-[#0f0f0f] overflow-hidden cursor-pointer
                      ${selected ? "border-green-500 ring-1 ring-green-500/30" : "border-[#1f1f1f] hover:border-green-500/40"}`}
                    >
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleLike(v.id);
                        }}
                        className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-[#0f0f0f]/90 hover:bg-[#1a1a1a] border border-[#1f1f1f]"
                        aria-label={liked[v.id] ? "Unlike vehicle" : "Like vehicle"}
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            liked[v.id]
                              ? "fill-green-500 text-green-500"
                              : "text-white"
                          }`}
                        />
                      </button>

                      <div className="relative rounded-lg overflow-hidden">
                        <img
                          src={v.image}
                          alt={v.name}
                          className={`h-[100px] sm:h-[110px] w-full object-cover ${v.imagePosition ?? "object-center"}`}
                        />
                      </div>
                    <h3 className="mt-3 font-bold text-[16px] text-white">{v.name}</h3>
                    <div className="flex gap-3 mt-2 text-[16px] text-white">
                        <span className="flex items-center gap-1">
                          <Gauge className="w-3.5 h-3.5 text-green-500" />
                          {v.range}
                        </span>
                        <span className="flex items-center gap-1">
                          <Zap className="w-3.5 h-3.5 text-green-500" />
                          {v.speed}
                        </span>
                      </div>
                      <p className="mt-2 font-bold text-green-500 text-[16px]">
                        {v.price}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Swipe left hint — left arrows on right edge */}
              <button
                type="button"
                onClick={scrollVehiclesRight}
                className="absolute right-0 top-0 bottom-2 z-10 w-14 sm:w-16 flex flex-col items-center justify-center gap-1 bg-gradient-to-l from-[#070707] from-30% via-[#070707]/85 to-transparent md:hidden"
                aria-label="Swipe left to see more vehicles"
              >
                <span className="flex -space-x-4 items-center pointer-events-none">
                  <ChevronsLeft className="w-8 h-8 sm:w-9 sm:h-9 text-green-500/35 stroke-[2.5]" />
                  <ChevronsLeft className="w-8 h-8 sm:w-9 sm:h-9 text-green-500 stroke-[2.5] animate-[swipe-left_1.4s_ease-in-out_infinite]" />
                </span>
                <span className="text-[16px] text-white font-medium tracking-wide">
                  Swipe
                </span>
              </button>

              {/* Scroll back — right arrows on left edge */}
              <button
                type="button"
                onClick={scrollVehiclesLeft}
                className="absolute left-0 top-0 bottom-2 z-10 w-12 sm:w-14 flex items-center justify-center bg-gradient-to-r from-[#070707] from-40% to-transparent md:hidden"
                aria-label="Scroll vehicles left"
              >
                <ChevronsRight className="w-7 h-7 sm:w-8 sm:h-8 text-green-500/70 stroke-[2.5]" />
              </button>
            </div>
          </section>

          {/* Step 2 & 3 — ek div me flex */}
          <div className="mb-6 sm:mb-8 flex flex-col lg:flex-row gap-6 lg:gap-8 w-full">
            {/* Step 2: Dates & Time */}
            <section className="flex-1 min-w-0">
              <h2 className="flex items-center gap-2 font-bold text-[16px] text-white mb-3 sm:mb-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500 text-black text-[16px] font-bold shrink-0">
                  2
                </span>
                Select Dates &amp; Time
              </h2>
              <div className="bg-[#0f0f0f] border border-[#1f1f1f] rounded-xl sm:rounded-2xl overflow-hidden">
                <div className="flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-[#1f1f1f]">
                  <label className="flex-1 p-4 sm:p-5 cursor-text">
                    <span className="text-[16px] text-white block mb-2">Start Date</span>
                    <div className="flex items-center gap-2.5">
                      <Calendar className="w-5 h-5 text-green-500 shrink-0" />
                      <input
                        type="text"
                        defaultValue="18 May 2025"
                        className="bg-transparent outline-none w-full text-[16px] text-white"
                      />
                    </div>
                  </label>
                  <label className="flex-1 p-4 sm:p-5 cursor-text">
                    <span className="text-[16px] text-white block mb-2">End Time</span>
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-5 h-5 text-green-500 shrink-0" />
                      <input
                        type="text"
                        defaultValue="10:00 AM"
                        className="bg-transparent outline-none w-full text-[16px] text-white"
                      />
                    </div>
                  </label>
                </div>
              </div>
              <p className="mt-3 text-green-500 text-[16px] font-semibold">
                Total Duration: 7 Days
              </p>
            </section>

            {/* Step 3: Choose Plan */}
            <section className="flex-1 min-w-0">
              <h2 className="flex items-center gap-2 font-bold text-[16px] text-white mb-3 sm:mb-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500 text-black text-[16px] font-bold shrink-0">
                  3
                </span>
                Choose Plan
              </h2>
              <div className="flex w-full gap-2 sm:gap-3">
                {plans.map((p) => {
                  const selected = selectedPlan === p.id;
                  return (
                    <div key={p.id} className="flex-1 min-w-0">
                      <button
                        type="button"
                        onClick={() => setSelectedPlan(p.id)}
                        className={`w-full h-full text-left rounded-xl sm:rounded-2xl p-3 sm:p-4 border-2 transition-colors bg-[#0f0f0f]
                        ${selected ? "border-green-500 ring-1 ring-green-500/30" : "border-[#1f1f1f] hover:border-green-500/40"}`}
                      >
                        {p.save && (
                          <span className="inline-block text-[16px] font-semibold text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full mb-2">
                            {p.save}
                          </span>
                        )}
                        <h3 className="font-bold text-[16px] text-white">{p.label}</h3>
                        <p className="mt-1 text-green-500 font-bold text-[16px]">
                          {p.price}
                          <span className="block text-white font-normal text-[16px] mt-0.5">
                            {p.period}
                          </span>
                        </p>
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Step 4: Locations */}
          <section className="mb-6 xl:mb-0">
            <h2 className="flex items-center gap-2 font-bold text-[16px] text-white mb-3 sm:mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500 text-black text-[16px] font-bold shrink-0">
                4
              </span>
              Pickup &amp; Drop-off Location
            </h2>
            <div className="bg-[#0f0f0f] border border-[#1f1f1f] rounded-xl sm:rounded-2xl overflow-hidden">
              <div className="flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-[#1f1f1f]">
                <label className="flex-1 p-4 sm:p-5 cursor-text">
                  <span className="text-[16px] text-white block mb-2">Pickup Location</span>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-5 h-5 text-green-500 shrink-0" />
                    <input
                      type="text"
                      defaultValue="MG Road, Bangalore"
                      className="bg-transparent outline-none w-full text-[16px] text-white"
                    />
                  </div>
                </label>
                <label className="flex-1 p-4 sm:p-5 cursor-text">
                  <span className="text-[16px] text-white block mb-2">Drop-off Location</span>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-5 h-5 text-green-500 shrink-0" />
                    <input
                      type="text"
                      defaultValue="MG Road, Bangalore"
                      disabled={!differentDropoff}
                      className="bg-transparent outline-none w-full text-[16px] text-white disabled:opacity-50"
                    />
                  </div>
                </label>
              </div>
            </div>
            <label className="flex items-center gap-2 mt-4 cursor-pointer text-[16px] text-white">
              <input
                type="checkbox"
                checked={differentDropoff}
                onChange={(e) => setDifferentDropoff(e.target.checked)}
                className="w-4 h-4 rounded border-[#333] accent-green-500"
              />
              Drop off at a different location
            </label>
          </section>
        </div>

        {/* Right: Booking Summary — desktop */}
        <aside className="hidden xl:flex flex-col w-[340px] 2xl:w-[360px] shrink-0 border-l border-[#1f1f1f] p-5 md:p-6 bg-[#070707] sticky top-0 max-h-screen overflow-y-auto hide-scroll">
          <BookingSummary vehicle={vehicle} plan={plan} />
        </aside>
      </div>

      {/* Mobile: sticky summary bar */}
      <div className="xl:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#0a0a0a]/95 backdrop-blur-md border-t border-[#222] px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <div className="flex items-center justify-between gap-3 max-w-lg mx-auto sm:max-w-none">
          <div className="min-w-0">
            <p className="text-[16px] text-white">Total Amount</p>
            <p className="text-[16px] font-bold text-green-500">₹350.00</p>
          </div>
          <button
            type="button"
            onClick={() => setSummaryOpen(true)}
            className="shrink-0 px-4 py-2.5 rounded-xl border border-[#333] text-[16px] font-medium hover:bg-[#111]"
          >
            View Summary
          </button>
          <button
            type="button"
            className="shrink-0 flex-1 max-w-[180px] bg-green-500 hover:bg-green-400 text-black font-bold py-2.5 rounded-xl text-[16px] transition-colors"
          >
            Continue to Payment
          </button>
        </div>
      </div>

      {/* Mobile: summary sheet */}
      {summaryOpen && (
        <>
          <div
            className="xl:hidden fixed inset-0 bg-black/60 z-40"
            onClick={() => setSummaryOpen(false)}
            aria-hidden
          />
          <div className="xl:hidden fixed bottom-0 left-0 right-0 z-50 max-h-[85vh] overflow-y-auto hide-scroll rounded-t-2xl bg-[#070707] border-t border-[#1f1f1f] p-5 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-[16px] text-white">Booking Summary</h3>
              <button
                type="button"
                onClick={() => setSummaryOpen(false)}
                className="p-2 rounded-lg hover:bg-[#111]"
                aria-label="Close summary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <BookingSummary vehicle={vehicle} plan={plan} showPaymentButton />
          </div>
        </>
      )}

    </div>
  );
};

function BookingSummary({ vehicle, plan, showPaymentButton = true }) {
  const detailRows = [
    { label: "Plan", value: plan.label },
    { label: "Duration", value: "7 Days" },
    { label: "Pickup", value: "18 May 2025, 10:00 AM" },
    { label: "Drop-off", value: "25 May 2025, 10:00 AM" },
    { label: "Pickup Location", value: "MG Road, Bangalore" },
    { label: "Drop-off Location", value: "MG Road, Bangalore" },
  ];

  return (
    <div className="flex flex-col h-full text-[16px] text-white">
      <h3 className="font-bold text-[16px] text-white mb-5 hidden xl:block">Booking Summary</h3>

      {/* Vehicle card */}
      <div className="bg-[#0f0f0f] rounded-xl sm:rounded-2xl border border-[#1f1f1f] overflow-hidden">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="w-full h-[100px] object-cover"
        />
        <div className="p-4">
          <h4 className="font-bold text-[16px] text-white">{vehicle.name}</h4>
          <div className="flex gap-4 mt-2 text-[16px] text-white">
            <span className="flex items-center gap-1.5">
              <Gauge className="w-4 h-4 text-green-500" />
              {vehicle.range}
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-green-500" />
              {vehicle.speed}
            </span>
          </div>
          <p className="mt-2 font-bold text-green-500">{vehicle.price}</p>
        </div>
      </div>

      {/* Details */}
      <div className="mt-4 bg-[#0f0f0f] rounded-xl sm:rounded-2xl border border-[#1f1f1f] p-4">
        <p className="text-[16px] text-white uppercase tracking-wider font-semibold mb-3">
          Trip Details
        </p>
        <ul className="space-y-3">
          {detailRows.map(({ label, value }) => (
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

      {/* Price */}
      <div className="mt-4 bg-[#0f0f0f] rounded-xl sm:rounded-2xl border border-[#1f1f1f] p-4 space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-white">Base Fare</span>
          <span className="font-medium text-white">₹350.00</span>
        </div>
        <div className="h-px bg-[#1f1f1f]" />
        <div className="flex justify-between items-center">
          <span className="font-bold text-[16px] text-white">Total Amount</span>
          <span className="font-bold text-green-500 text-[16px]">₹350.00</span>
        </div>
      </div>

      {showPaymentButton && (
        <button
          type="button"
          className="w-full bg-green-500 hover:bg-green-400 text-black font-bold py-3.5 rounded-xl mt-4 text-[16px] transition-colors"
        >
          Continue to Payment
        </button>
      )}

      {/* Benefits */}
      <div className="mt-4 bg-[#0f0f0f] rounded-xl sm:rounded-2xl border border-[#1f1f1f] p-4">
        <p className="text-[16px] text-white uppercase tracking-wider font-semibold mb-3">
          Offers &amp; Benefits
        </p>
        <ul className="space-y-2.5">
          {benefits.map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="flex items-center gap-3 bg-[#111] rounded-xl px-3 py-2.5 border border-[#1f1f1f]"
            >
              <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-green-500/10 shrink-0">
                <Icon className="w-4 h-4 text-green-500" />
              </span>
              <span className="font-medium text-[16px] text-white">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Booking;
