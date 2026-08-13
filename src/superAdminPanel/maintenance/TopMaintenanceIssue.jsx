// TopMaintenanceIssues.jsx

import React from "react";
import {
  BatteryCharging,
  Disc3,
  CircleDot,
  Cog,
} from "lucide-react";

const maintenanceIssues = [
  {
    issue: "Battery Issues",
    count: 156,
    percentage: 24.7,
    icon: BatteryCharging,
    color: "bg-green-500",
    iconColor: "text-green-400",
    iconBg: "bg-green-500/20",
  },
  {
    issue: "Tyre Problems",
    count: 120,
    percentage: 19.0,
    icon: CircleDot,
    color: "bg-blue-500",
    iconColor: "text-blue-400",
    iconBg: "bg-blue-500/20",
  },
  {
    issue: "Brake System",
    count: 68,
    percentage: 10.8,
    icon: Disc3,
    color: "bg-orange-500",
    iconColor: "text-orange-400",
    iconBg: "bg-orange-500/20",
  },
  {
    issue: "Motor Issues",
    count: 56,
    percentage: 8.9,
    icon: Cog,
    color: "bg-purple-500",
    iconColor: "text-purple-400",
    iconBg: "bg-purple-500/20",
  },
];

const TopMaintenanceIssue = () => {
  return (
    <div className="border border-[#13304D] rounded-xl p-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-white text-lg font-semibold">
          Top Maintenance Issues
        </h2>

        <p className="text-gray-400 text-sm">
          Most common maintenance problems across vehicles
        </p>
      </div>

      {/* Issues */}
      <div className="space-y-4">
        {maintenanceIssues.map((item, index) => {
          const Icon = item.icon;

          return (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.iconBg}`}
                  >
                    <Icon
                      size={16}
                      className={item.iconColor}
                    />
                  </div>

                  <span className="text-gray-300 text-sm">
                    {item.issue}
                  </span>
                </div>

                <div className="text-right">
                  <p className="text-white text-sm font-medium">
                    {item.count}
                  </p>

                  <p className="text-xs text-gray-400">
                    {item.percentage}%
                  </p>
                </div>
              </div>

              <div className="w-full bg-[#13304D] rounded-full h-2">
                <div
                  className={`${item.color} h-2 rounded-full`}
                  style={{
                    width: `${item.percentage}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TopMaintenanceIssue;