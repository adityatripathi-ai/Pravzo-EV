import React, { useState } from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts";
import { Info } from "lucide-react";

const data = [
  { month: "Jan", revenue: 320000 },
  { month: "Feb", revenue: 410000 },
  { month: "Mar", revenue: 380000 },
  { month: "Apr", revenue: 520000 },
  { month: "May", revenue: 1247530 },
  { month: "Jun", revenue: 980000 },
  { month: "Jul", revenue: 1050000 },
  { month: "Aug", revenue: 990000 },
  { month: "Sep", revenue: 1080000 },
  { month: "Oct", revenue: 1120000 },
  { month: "Nov", revenue: 1180000 },
  { month: "Dec", revenue: 1240000 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0B1220] border border-gray-700/40 rounded-xl px-3 py-2 shadow-xl">
        <p className="text-gray-400 text-[10px] mb-1">{label} 2024</p>
        <p className="text-white text-xs font-bold">
          ₹ {payload[0].value.toLocaleString("en-IN")}
        </p>
      </div>
    );
  }
  return null;
};

const RevenueAnalytics = () => {
  const [period, setPeriod] = useState("This Year");

  return (
    <div className="border border-gray-700/30 rounded-2xl p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-1.5">
          <h2 className="text-white font-semibold text-sm">Revenue Analytics</h2>
          <Info size={13} className="text-gray-600" />
        </div>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="appearance-none bg-[#060D1A] border border-gray-700/40 text-gray-400 text-[10px] rounded-lg px-2 py-1 focus:outline-none cursor-pointer"
        >
          <option>This Year</option>
          <option>Last Year</option>
        </select>
      </div>

      {/* Big number */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-white text-xl font-bold">₹ 1,24,75,300</span>
        <span className="text-green-400 text-[10px] font-medium bg-green-400/10 px-2 py-0.5 rounded-full">
          ↑ 18.5% vs Apr 2024
        </span>
      </div>

      {/* Chart */}
      <div className="h-44">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: "#6b7280", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#6b7280", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#6366f1"
              strokeWidth={2.5}
              fill="url(#revenueGrad)"
              dot={{ fill: "#6366f1", r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5, fill: "#818cf8", strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueAnalytics;