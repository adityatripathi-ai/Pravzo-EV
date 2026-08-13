// BookingOverview.jsx

import { ChevronDown } from "lucide-react";

export default function BookingOverview() {
  return (
    <div className=" border border-[#13304D] rounded-xl p-4 h-full">

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-white font-semibold">Booking Overview</h2>

        <button className="flex items-center gap-2 text-xs text-gray-400 border border-[#13304D] px-3 py-1 rounded-lg">
          This Month
          <ChevronDown size={14} />
        </button>
      </div>

      <div className="flex gap-5 text-xs mb-2">
        <div className="flex items-center gap-2">
          <div className="w-6 h-[2px] bg-green-500 rounded"></div>
          <span className="text-gray-400">Total Bookings</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-[2px] bg-blue-500 rounded"></div>
          <span className="text-gray-400">Completed Bookings</span>
        </div>
      </div>

      {/* Chart with Y-axis labels */}
      <div className="relative h-56 mt-2">

        {/* Y axis labels */}
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-[10px] text-gray-600 pr-2">
          <span>1.25K</span>
          <span>1K</span>
          <span>750</span>
          <span>500</span>
          <span>250</span>
          <span>0</span>
        </div>

        {/* SVG chart */}
        <div className="ml-8 h-full relative">
          <svg viewBox="0 0 500 200" className="w-full h-full" preserveAspectRatio="none">

            {/* Grid lines */}
            {[0, 40, 80, 120, 160, 200].map((y, i) => (
              <line key={i} x1="0" y1={y} x2="500" y2={y} stroke="#0e2236" strokeWidth="1" />
            ))}

            {/* Green area fill */}
            <path
              d="M0 160 C30 130,60 140,90 100 C120 60,150 120,180 90 C210 60,240 110,270 80 C300 50,330 90,360 70 C390 50,430 80,500 40 L500 200 L0 200 Z"
              fill="url(#greenFill)"
              opacity="0.3"
            />

            {/* Green line */}
            <path
              d="M0 160 C30 130,60 140,90 100 C120 60,150 120,180 90 C210 60,240 110,270 80 C300 50,330 90,360 70 C390 50,430 80,500 40"
              fill="none"
              stroke="#22c55e"
              strokeWidth="2.5"
            />

            {/* Blue area fill */}
            <path
              d="M0 185 C30 175,60 165,90 170 C120 155,150 180,180 165 C210 150,240 175,270 160 C300 145,330 165,360 155 C390 145,430 160,500 135 L500 200 L0 200 Z"
              fill="url(#blueFill)"
              opacity="0.2"
            />

            {/* Blue line */}
            <path
              d="M0 185 C30 175,60 165,90 170 C120 155,150 180,180 165 C210 150,240 175,270 160 C300 145,330 165,360 155 C390 145,430 160,500 135"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2.5"
            />

            {/* Tooltip dot on green line */}
            <circle cx="270" cy="80" r="5" fill="#22c55e" />
            <circle cx="270" cy="80" r="9" fill="#22c55e" fillOpacity="0.2" />

            <defs>
              <linearGradient id="greenFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22c55e" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="blueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          {/* Tooltip */}
          <div className="absolute top-[25%] left-[50%] -translate-x-1/2 bg-[#0a1929] border border-[#13304D] rounded-lg px-3 py-2 text-xs pointer-events-none">
            <p className="text-gray-400 mb-1">16 May 2025</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-gray-300">Total Bookings</span>
              <span className="text-white font-bold ml-1">875</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              <span className="text-gray-300">Completed</span>
              <span className="text-white font-bold ml-1">620</span>
            </div>
          </div>

          {/* X axis labels */}
          <div className="flex justify-between text-[10px] text-gray-600 mt-1 px-1">
            <span>01 May</span>
            <span>06 May</span>
            <span>11 May</span>
            <span>16 May</span>
            <span>21 May</span>
            <span>26 May</span>
            <span>31 May</span>
          </div>
        </div>
      </div>
    </div>
  );
}