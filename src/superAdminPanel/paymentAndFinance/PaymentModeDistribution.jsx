import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "UPI", value: 54.2, amount: "₹ 25,10,420", color: "#22c55e" },
  { name: "Card", value: 24.6, amount: "₹ 11,39,780", color: "#3b82f6" },
  { name: "Bank Transfer", value: 15.3, amount: "₹ 7,08,320", color: "#a855f7" },
  { name: "Wallet", value: 5.9, amount: "₹ 2,73,630", color: "#f59e0b" },
];

const PaymentModeDistribution = () => {
  return (
    <div className="w-full max-w-xs px-4 pb-4">
      <div className="border border-gray-700/30 rounded-2xl p-4">

        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-semibold text-sm">
            Payment Mode Distribution
          </h2>
          <select className="appearance-none bg-[#060D1A] border border-gray-700/40 text-gray-400 text-[10px] rounded-lg px-2 py-1 focus:outline-none cursor-pointer">
            <option>This Month</option>
            <option>Last Month</option>
            <option>This Year</option>
          </select>
        </div>

        {/* Donut + Legend */}
        <div className="flex items-center gap-3">

          {/* Donut Chart with center text */}
          <div className="relative h-36 w-36 flex-shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  innerRadius={42}
                  outerRadius={62}
                  paddingAngle={3}
                  startAngle={90}
                  endAngle={-270}
                >
                  {data.map((item, index) => (
                    <Cell key={index} fill={item.color} strokeWidth={0} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-white font-bold text-[11px] leading-tight">
                ₹ 46,32,150
              </span>
              <span className="text-gray-500 text-[8px] mt-0.5 text-center leading-tight">
                Total Collections
              </span>
            </div>
          </div>

          {/* Legend */}
          <div className="flex-1 space-y-2.5">
            {data.map((item) => (
              <div key={item.name}>
                <div className="flex items-center justify-between mb-0.5">
                  <div className="flex items-center gap-1.5">
                    <div
                      className="h-2 w-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-gray-400 text-[9px]">{item.name}</span>
                  </div>
                  <span className="text-white text-[9px] font-semibold">
                    {item.value}%
                  </span>
                </div>
                <p className="text-gray-600 text-[8px] pl-3.5">{item.amount}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default PaymentModeDistribution;