import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Active", value: 982, percent: "78.1%", color: "#22c55e" },
  { name: "In Maintenance", value: 48, percent: "3.8%", color: "#a855f7" },
  { name: "Low Battery", value: 76, percent: "6.1%", color: "#f59e0b" },
  { name: "Out of Service", value: 150, percent: "11.9%", color: "#06b6d4" },
];

const FleetStatusDistribution = () => {
  return (
    <div className="border border-slate-800 rounded-2xl p-5 h-full">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-white text-xl font-semibold">
          Fleet Status Distribution
        </h2>

        <select className="bg-[#0c1d33] border border-slate-700 text-slate-300 rounded-lg px-3 py-2">
          <option>This Month</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        {/* Donut Chart */}
        <div className="h-[260px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                innerRadius={70}
                outerRadius={95}
                paddingAngle={2}
              >
                {data.map((item) => (
                  <Cell
                    key={item.name}
                    fill={item.color}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-slate-400 text-sm">Total</p>
            <h3 className="text-4xl font-bold text-white">
              1,256
            </h3>
            <p className="text-slate-400">
              Vehicles
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="space-y-6">
          {data.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-slate-300">
                  {item.name}
                </span>
              </div>

              <span className="text-white">
                {item.value} ({item.percent})
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FleetStatusDistribution;