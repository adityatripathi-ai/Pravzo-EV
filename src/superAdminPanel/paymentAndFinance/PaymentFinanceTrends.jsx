import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { date: "1 May", collections: 18000, payouts: 9000, refunds: 500 },
  { date: "5 May", collections: 26000, payouts: 14000, refunds: 800 },
  { date: "8 May", collections: 35000, payouts: 20000, refunds: 1200 },
  { date: "12 May", collections: 27000, payouts: 13000, refunds: 700 },
  { date: "15 May", collections: 39000, payouts: 19000, refunds: 1000 },
  { date: "19 May", collections: 30000, payouts: 15000, refunds: 600 },
  { date: "22 May", collections: 31000, payouts: 14000, refunds: 500 },
  { date: "26 May", collections: 30000, payouts: 16000, refunds: 700 },
  { date: "29 May", collections: 29000, payouts: 15000, refunds: 600 },
  { date: "31 May", collections: 46322, payouts: 28456, refunds: 678 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0B1220] border border-gray-700/40 rounded-xl px-3 py-2">
        <p className="text-gray-400 text-[10px] mb-0.5">{label}</p>
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center gap-1.5 py-0.5">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-gray-400 text-[10px] capitalize">{entry.dataKey}:</span>
            <span className="text-white text-xs font-bold">
              ₹ {entry.value.toLocaleString("en-IN")}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const PaymentTrends = () => {
  return (
    <div className="w-full max-w-xs px-4 pb-4">
      <div className="border border-gray-700/30 rounded-2xl p-4">

        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-semibold text-sm">Payment Trends</h2>
          <select className="appearance-none bg-[#060D1A] border border-gray-700/40 text-gray-400 text-[10px] rounded-lg px-2 py-1 focus:outline-none cursor-pointer">
            <option>This Month</option>
            <option>Last Month</option>
            <option>This Year</option>
          </select>
        </div>

        {/* Legend */}
        <div className="flex gap-3 mb-2">
          {[
            { color: "bg-green-500", label: "Collections" },
            { color: "bg-blue-500", label: "Payouts" },
            { color: "bg-red-500", label: "Refunds" },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-1">
              <div className={`h-2 w-2 rounded-full ${color}`} />
              <span className="text-gray-500 text-[9px]">{label}</span>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="h-36">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.05)"
                vertical={false}
              />
              <XAxis
                dataKey="date"
                tick={{ fill: "#6b7280", fontSize: 9 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#6b7280", fontSize: 9 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="collections"
                stroke="#22c55e"
                strokeWidth={2}
                dot={{ fill: "#22c55e", r: 3, strokeWidth: 0 }}
                activeDot={{ r: 5, strokeWidth: 0 }}
              />
              <Line
                type="monotone"
                dataKey="payouts"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ fill: "#3b82f6", r: 3, strokeWidth: 0 }}
                activeDot={{ r: 5, strokeWidth: 0 }}
              />
              <Line
                type="monotone"
                dataKey="refunds"
                stroke="#ef4444"
                strokeWidth={2}
                dot={{ fill: "#ef4444", r: 3, strokeWidth: 0 }}
                activeDot={{ r: 5, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-700/30">
          <span className="text-gray-500 text-[10px]">Peak this month</span>
          <span className="text-green-400 text-xs font-bold">₹ 46,322</span>
        </div>

      </div>
    </div>
  );
};

export default PaymentTrends;