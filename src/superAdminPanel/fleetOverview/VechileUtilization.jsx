import React from "react";

const VehicleUtilization = () => {
  return (
    <div className="border border-slate-800 rounded-2xl p-5 h-full">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-white text-xl font-semibold">
          Vehicle Utilization
        </h2>

        <select className="bg-[#0c1d33] border border-slate-700 text-slate-300 rounded-lg px-3 py-2">
          <option>This Month</option>
        </select>
      </div>

      <div className="flex flex-col items-center justify-center h-[320px]">
        {/* Semi Circle Gauge */}
        <div className="relative w-64 h-36 overflow-hidden">
          <svg
            viewBox="0 0 200 120"
            className="w-full h-full"
          >
            {/* Background Arc */}
            <path
              d="M20 100 A80 80 0 0 1 180 100"
              fill="none"
              stroke="#1e293b"
              strokeWidth="12"
              strokeLinecap="round"
            />

            {/* Progress Arc */}
            <path
              d="M20 100 A80 80 0 0 1 180 100"
              fill="none"
              stroke="#22c55e"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="251"
              strokeDashoffset="69"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center mt-10">
            <h3 className="text-5xl font-bold text-white">
              72.4%
            </h3>

            <p className="text-slate-400 text-lg mt-2">
              Utilization Rate
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <span className="text-green-400 text-xl font-semibold">
            ↑ 6.8%
          </span>

          <span className="text-slate-400 ml-2">
            from last month
          </span>
        </div>
      </div>
    </div>
  );
};

export default VehicleUtilization;