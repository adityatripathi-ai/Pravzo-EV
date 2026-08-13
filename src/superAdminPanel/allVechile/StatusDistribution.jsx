import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Active", value: 982, color: "#22c55e" },
  { name: "In Maintenance", value: 48, color: "#eab308" },
  { name: "Low Battery", value: 76, color: "#f97316" },
  { name: "Out of Service", value: 150, color: "#ef4444" },
];

const StatusDistribution = () => {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className=" border border-[#13304D] rounded-xl p-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-white text-lg font-semibold">
          Status Distribution
        </h2>
        <p className="text-gray-400 text-sm">
          Vehicle status breakdown across the fleet
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* Donut Chart */}
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                innerRadius={35}
                outerRadius={55}
                paddingAngle={3}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={entry.color}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Status List */}
        <div className="space-y-3">
          {data.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: item.color,
                  }}
                />
                <span className="text-gray-300 text-sm">
                  {item.name}
                </span>
              </div>

              <div className="text-right">
                <p className="text-white font-medium text-sm">
                  {item.value}
                </p>
                <p className="text-gray-400 text-xs">
                  {((item.value / total) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatusDistribution;