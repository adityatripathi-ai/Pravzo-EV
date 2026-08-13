// MaintenanceCostOverview.jsx

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const data = [
  { day: "01 May", cost: 500 },
  { day: "03 May", cost: 300 },
  { day: "05 May", cost: 1000 },
  { day: "07 May", cost: 750 },
  { day: "09 May", cost: 1050 },
  { day: "11 May", cost: 400 },
  { day: "13 May", cost: 1250 },
  { day: "15 May", cost: 900 },
  { day: "17 May", cost: 1100 },
  { day: "19 May", cost: 700 },
  { day: "21 May", cost: 950 },
  { day: "23 May", cost: 850 },
  { day: "25 May", cost: 1000 },
  { day: "27 May", cost: 1300 },
  { day: "29 May", cost: 1150 },
  { day: "31 May", cost: 980 },
];

const MaintenanceCostOverview = () => {
  return (
    <div className="border border-[#13304D] rounded-xl p-4 h-[360px]">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-white text-lg font-semibold">
            Maintenance Cost Overview
          </h2>

          <p className="text-3xl font-bold text-white mt-2">
            ₹4,750
          </p>

          <p className="text-green-400 text-sm mt-1">
            ↑ 14.6% <span className="text-gray-400">vs last month</span>
          </p>
        </div>

        <button className="text-xs text-gray-300 border border-[#13304D] px-3 py-1 rounded-md">
          This Month
        </button>
      </div>

      {/* Chart */}
      <div className="h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis
              dataKey="day"
              stroke="#94A3B8"
              tick={{ fontSize: 11 }}
              interval={2}
            />

            <YAxis
              stroke="#94A3B8"
              tick={{ fontSize: 11 }}
              ticks={[0, 500, 1000, 1500]}
              tickFormatter={(value) =>
                value === 0 ? "0" : value >= 1000 ? `${value / 1000}K` : value
              }
            />

            <Tooltip
              formatter={(value) => [`₹${value}`, "Cost"]}
              contentStyle={{
                background: "#071B2F",
                border: "1px solid #13304D",
                borderRadius: "8px",
              }}
            />

            <Bar
              dataKey="cost"
              fill="#22c55e"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MaintenanceCostOverview;