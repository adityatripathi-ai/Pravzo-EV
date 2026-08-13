import React, { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Info } from "lucide-react";

const data = [
  { name: "UPI",         value: 45.2, amount: "₹ 56,33,200", color: "#22c55e" },
  { name: "Card",        value: 24.6, amount: "₹ 30,67,800", color: "#3b82f6" },
  { name: "Wallet",      value: 15.3, amount: "₹ 19,06,500", color: "#f59e0b" },
  { name: "Net Banking", value: 10.1, amount: "₹ 12,60,300", color: "#a855f7" },
  { name: "Cash",        value:  4.8, amount: "₹ 5,97,500",  color: "#ef4444" },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className=" border border-gray-700/40 rounded-xl px-3 py-2 shadow-xl">
        <div className="flex items-center gap-1.5 mb-1">
          <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: d.color }} />
          <span className="text-gray-300 text-[11px] font-semibold">{d.name}</span>
        </div>
        <p className="text-white text-xs font-bold">{d.amount}</p>
        <p className="text-gray-500 text-[10px]">{d.value}% of total</p>
      </div>
    );
  }
  return null;
};

const RevenueByPaymentMode = () => {
  const [period, setPeriod] = useState("This Month");

  return (
    <div className="border border-gray-700/30 rounded-2xl p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1.5">
          <h2 className="text-white font-semibold text-sm">Revenue by Payment Mode</h2>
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

      {/* Chart + Legend */}
      <div className="flex items-center gap-4">
        {/* Donut */}
        <div className="relative h-40 w-40 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                innerRadius={46}
                outerRadius={68}
                paddingAngle={2}
                startAngle={90}
                endAngle={-270}
              >
                {data.map((item, i) => (
                  <Cell key={i} fill={item.color} strokeWidth={0} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-white font-bold text-[11px] leading-tight">₹ 1,24,75,300</span>
            <span className="text-gray-500 text-[8px] mt-0.5 text-center">Total</span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 space-y-2">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-gray-400 text-[10px]">{item.name}</span>
              </div>
              <div className="text-right">
                <span className="text-white text-[10px] font-semibold">{item.value}%</span>
                <p className="text-gray-600 text-[9px]">{item.amount}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-3 pt-3 border-t border-gray-700/30">
        <button className="text-indigo-400 text-[11px] font-medium hover:text-indigo-300 transition-colors flex items-center gap-1">
          View Detailed Report
          <span>→</span>
        </button>
      </div>
    </div>
  );
};

export default RevenueByPaymentMode;