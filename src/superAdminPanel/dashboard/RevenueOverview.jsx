// RevenueOverview.jsx

import { ChevronDown } from "lucide-react";

export default function RevenueOverview() {
  return (
    <div className=" border border-[#13304D] rounded-xl p-4 h-full">

      <div className="flex justify-between mb-2">
        <h2 className="text-white font-semibold">Revenue Overview</h2>

        <button className="flex items-center gap-2 text-xs text-gray-400 border border-[#13304D] px-3 py-1 rounded-lg">
          This Month
          <ChevronDown size={14} />
        </button>
      </div>

      <h3 className="text-3xl font-bold text-white">₹24,75,680</h3>
      <p className="text-green-400 text-sm mt-1">↑ +16.3% vs last month</p>

      {/* Donut chart */}
      <div className="flex justify-center mt-4">
        <div className="relative w-40 h-40">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            {/* Bookings - green 66.5% */}
            <circle cx="50" cy="50" r="35" fill="none" stroke="#22c55e" strokeWidth="14"
              strokeDasharray="146.5 73.5" strokeDashoffset="0" />
            {/* Delivery - blue 13.1% */}
            <circle cx="50" cy="50" r="35" fill="none" stroke="#3b82f6" strokeWidth="14"
              strokeDasharray="28.9 191.1" strokeDashoffset="-146.5" />
            {/* Commission - purple 11.5% */}
            <circle cx="50" cy="50" r="35" fill="none" stroke="#a855f7" strokeWidth="14"
              strokeDasharray="25.3 194.7" strokeDashoffset="-175.4" />
            {/* Other - orange 8.9% */}
            <circle cx="50" cy="50" r="35" fill="none" stroke="#f97316" strokeWidth="14"
              strokeDasharray="19.6 200.4" strokeDashoffset="-200.7" />
          </svg>

          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-gray-400 text-[9px]">Total Revenue</span>
            <span className="text-white font-bold text-base">₹24.75L</span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 space-y-2">
        {[
          { label: "Bookings",        value: "₹16,45L", pct: "66.5%", color: "bg-green-500" },
          { label: "Delivery Charges",value: "₹3,25L",  pct: "13.1%", color: "bg-blue-500" },
          { label: "Commission",      value: "₹2,85L",  pct: "11.5%", color: "bg-purple-500" },
          { label: "Other Income",    value: "₹2,20L",  pct: "8.9%",  color: "bg-orange-500" },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${item.color}`}></div>
              <span className="text-gray-400">{item.label}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-white">{item.value}</span>
              <span className="text-gray-600">({item.pct})</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}