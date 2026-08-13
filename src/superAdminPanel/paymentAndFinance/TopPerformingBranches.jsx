import React, { useState } from "react";
import { Info } from "lucide-react";

const branches = [
  { rank: 1, name: "Lucknow Main Branch", revenue: "₹ 12,45,300", performance: 95, color: "#22c55e" },
  { rank: 2, name: "Delhi Central Branch", revenue: "₹ 9,85,750",  performance: 82, color: "#22c55e" },
  { rank: 3, name: "Noida Sector 62",      revenue: "₹ 6,75,420",  performance: 68, color: "#3b82f6" },
  { rank: 4, name: "Kanpur Branch",        revenue: "₹ 4,85,600",  performance: 55, color: "#f59e0b" },
  { rank: 5, name: "Jaipur Branch",        revenue: "₹ 3,25,800",  performance: 42, color: "#ef4444" },
];

const TopPerformingBranches = () => {
  const [period, setPeriod] = useState("This Month");

  return (
    <div className="border border-gray-700/30 rounded-2xl p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-1.5">
          <h2 className="text-white font-semibold text-sm">Top Performing Branches</h2>
          <Info size={13} className="text-gray-600" />
        </div>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="appearance-none bg-[#060D1A] border border-gray-700/40 text-gray-400 text-[10px] rounded-lg px-2 py-1 focus:outline-none cursor-pointer"
        >
          <option>This Month</option>
          <option>Last Month</option>
          <option>This Year</option>
        </select>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-[24px_1fr_90px_100px] gap-2 mb-2 px-1">
        <span className="text-gray-600 text-[10px]">#</span>
        <span className="text-gray-600 text-[10px]">Branch Name</span>
        <span className="text-gray-600 text-[10px]">Revenue</span>
        <span className="text-gray-600 text-[10px]">Performance</span>
      </div>

      {/* Rows */}
      <div className="space-y-2">
        {branches.map((b) => (
          <div
            key={b.rank}
            className="grid grid-cols-[24px_1fr_90px_100px] gap-2 items-center px-1 py-1.5 rounded-xl hover:bg-white/5 transition-colors"
          >
            <span className="text-gray-500 text-[10px] font-medium">{b.rank}</span>
            <span className="text-gray-300 text-[11px] font-medium truncate">{b.name}</span>
            <span className="text-gray-300 text-[11px] font-semibold">{b.revenue}</span>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${b.performance}%`, backgroundColor: b.color }}
                />
              </div>
              <span className="text-gray-400 text-[10px] w-7 text-right">{b.performance}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer link */}
      <div className="mt-3 pt-3 border-t border-gray-700/30">
        <button className="text-indigo-400 text-[11px] font-medium hover:text-indigo-300 transition-colors flex items-center gap-1">
          View All Branch Performance
          <span>→</span>
        </button>
      </div>
    </div>
  );
};

export default TopPerformingBranches;