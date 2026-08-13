import React, { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", completed: 3200, ongoing: 1800, cancelled: 600 },
  { month: "Feb", completed: 4100, ongoing: 2100, cancelled: 700 },
  { month: "Mar", completed: 3800, ongoing: 1900, cancelled: 500 },
  { month: "Apr", completed: 5200, ongoing: 2600, cancelled: 800 },
  { month: "May", completed: 6100, ongoing: 3000, cancelled: 900 },
  { month: "Jun", completed: 5500, ongoing: 2700, cancelled: 750 },
  { month: "Jul", completed: 5900, ongoing: 2900, cancelled: 820 },
  { month: "Aug", completed: 5400, ongoing: 2500, cancelled: 700 },
  { month: "Sep", completed: 6200, ongoing: 3100, cancelled: 950 },
  { month: "Oct", completed: 6500, ongoing: 3200, cancelled: 1000 },
  { month: "Nov", completed: 6800, ongoing: 3400, cancelled: 1100 },
  { month: "Dec", completed: 7200, ongoing: 3600, cancelled: 1200 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0B1220] border border-gray-700/40 rounded-xl px-3 py-2 shadow-xl">
        <p className="text-gray-400 text-[10px] mb-1.5">{label} 2024</p>
        {payload.map((p) => (
          <div key={p.dataKey} className="flex items-center gap-2 py-0.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: p.fill }} />
            <span className="text-gray-400 text-[10px] capitalize">{p.dataKey}:</span>
            <span className="text-white text-[10px] font-bold">{p.value.toLocaleString("en-IN")}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const BookingsOverview = () => {
  const [period, setPeriod] = useState("This Year");

  return (
    <div className="border border-gray-700/30 rounded-2xl p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-white font-semibold text-sm">Bookings Overview</h2>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="appearance-none bg-[#060D1A] border border-gray-700/40 text-gray-400 text-[10px] rounded-lg px-2 py-1 focus:outline-none cursor-pointer"
        >
          <option>This Year</option>
          <option>Last Year</option>
        </select>
      </div>

      {/* Legend */}
      <div className="flex gap-4 mb-3">
        {[
          { color: "#22c55e", label: "Completed" },
          { color: "#3b82f6", label: "Ongoing" },
          { color: "#ef4444", label: "Cancelled" },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-sm" style={{ backgroundColor: color }} />
            <span className="text-gray-500 text-[9px]">{label}</span>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="h-44">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barCategoryGap="30%">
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
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
            <Bar dataKey="completed" fill="#22c55e" radius={[3, 3, 0, 0]} maxBarSize={8} />
            <Bar dataKey="ongoing"   fill="#3b82f6" radius={[3, 3, 0, 0]} maxBarSize={8} />
            <Bar dataKey="cancelled" fill="#ef4444" radius={[3, 3, 0, 0]} maxBarSize={8} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BookingsOverview;