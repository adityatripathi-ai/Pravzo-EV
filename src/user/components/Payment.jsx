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




const Payment = () => {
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

{/* Payment Section */}
<div className="border border-gray-800 rounded-xl p-6">
  <h2 className="text-2xl font-semibold text-white">Payment</h2>
  <p className="text-gray-400 mt-1">
    Choose a payment method and complete your booking.
  </p>

  {/* Offer Banner */}
  <div className="mt-6 flex items-center justify-between rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3">
    <span className="text-green-400 font-medium">
      🎉 Yay! You saved ₹140.00 with this booking
    </span>
    <button className="text-green-400 text-sm">View Details</button>
  </div>

  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
    {/* Left Side */}
    <div>
      <h3 className="text-white text-lg font-medium mb-4">
        Choose Payment Method
      </h3>

      <div className="space-y-3">
        <div className="flex items-center justify-between p-4 border border-green-500 rounded-xl bg-green-500/5">
          <div className="flex items-center gap-3">
            <input type="radio" checked readOnly />
            <div>
              <p className="text-white font-medium">UPI</p>
              <p className="text-sm text-gray-400">
                Pay using any UPI app
              </p>
            </div>
          </div>
          <span className="text-white font-semibold">UPI</span>
        </div>

        <div className="flex items-center justify-between p-4 border border-gray-800 rounded-xl">
          <div className="flex items-center gap-3">
            <input type="radio" />
            <div>
              <p className="text-white font-medium">Cards</p>
              <p className="text-sm text-gray-400">
                Visa, Mastercard, RuPay
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 border border-gray-800 rounded-xl">
          <div className="flex items-center gap-3">
            <input type="radio" />
            <div>
              <p className="text-white font-medium">Wallets</p>
              <p className="text-sm text-gray-400">
                PhonePe, Paytm, Amazon Pay
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 border border-gray-800 rounded-xl">
          <div className="flex items-center gap-3">
            <input type="radio" />
            <div>
              <p className="text-white font-medium">Net Banking</p>
              <p className="text-sm text-gray-400">
                All major banks supported
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 border border-gray-800 rounded-xl">
          <div className="flex items-center gap-3">
            <input type="radio" />
            <div>
              <p className="text-white font-medium">Pay Later</p>
              <p className="text-sm text-gray-400">
                Simpl, LazyPay & more
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Right Side */}
    <div className="border border-gray-800 rounded-xl p-6 flex flex-col items-center">
      <h3 className="text-white text-xl font-medium">
        Pay using UPI
      </h3>

      <p className="text-gray-400 text-sm mt-2">
        Scan the QR code using any UPI app
      </p>

      <div className="w-64 h-64 bg-white rounded-xl mt-6 flex items-center justify-center">
        QR CODE
      </div>

      <p className="text-gray-400 text-sm mt-4">
        UPI ID: pravazo@upi
      </p>

      <div className="mt-6 text-center">
        <p className="text-gray-400">Amount to Pay</p>
        <h2 className="text-4xl font-bold text-green-400">
          ₹2,860.00
        </h2>
      </div>

      <p className="text-green-400 text-sm mt-4">
        QR code expires in 09:42
      </p>
    </div>
  </div>

  {/* Coupon Section */}
  <div className="flex gap-4">

  <div className="mt-6 border w-[50%] border-gray-800 rounded-xl p-4">
    <h3 className="text-white font-medium mb-4">
      Offers & Coupons
    </h3>

    <div className="flex gap-3">
      <input
        type="text"
        placeholder="Enter promo code"
        className="flex-1 bg-transparent border border-gray-700 rounded-lg px-4 py-2 text-white"
      />

      <button className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded-lg text-black font-medium">
        Apply
      </button>
    </div>
  </div>
  <div className="mt-6 border w-[50%] border-gray-800 rounded-xl p-4">
   <div className="border border-green-500/20 bg-green-500/5 rounded-xl p-4 flex items-center justify-between">
  <div>
    <div className="flex items-center gap-2">
      <h4 className="text-white font-semibold">
        PRAVAZO10
      </h4>

      <span className="px-2 py-1 text-xs font-medium rounded-md bg-green-500/20 text-green-400">
        Applied
      </span>
    </div>

    <p className="text-sm text-green-400 mt-2">
      You saved ₹140.00
    </p>
  </div>

  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
    <Check className="w-5 h-5 text-black" />
  </div>
</div>
  </div>
  </div>

  {/* Buttons */}
  <div className="flex justify-between mt-8">
    <button className="px-6 py-3 border border-gray-700 rounded-lg text-white">
      ← Back
    </button>
    
    <NavLink to="/confirmBooking">
   <button className="px-8 py-3 bg-green-500 rounded-lg text-black font-semibold">
      Continue to Confirm Booking →
    </button>
    </NavLink>
  </div>

  <p className="text-center text-gray-500 text-sm mt-6">
    🔒 Your payment is 100% secure. We do not store your payment details.
  </p>
</div>
{/* Payment Section End */}


    </AppLayout>
  );
}


export default Payment;





