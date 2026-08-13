import React from "react";
import {
  BatteryFull,
  BatteryMedium,
  BatteryLow,
  BatteryWarning,
} from "lucide-react";

const batteryLevels = [
  {
    label: "80% - 100%",
    vehicles: 520,
    percentage: 41,
    icon: BatteryFull,
    color: "bg-green-500",
    iconColor: "text-green-400",
    iconBg: "bg-green-500/20",
  },
  {
    label: "50% - 79%",
    vehicles: 340,
    percentage: 27,
    icon: BatteryMedium,
    color: "bg-blue-500",
    iconColor: "text-blue-400",
    iconBg: "bg-blue-500/20",
  },
  {
    label: "20% - 49%",
    vehicles: 260,
    percentage: 21,
    icon: BatteryLow,
    color: "bg-orange-500",
    iconColor: "text-orange-400",
    iconBg: "bg-orange-500/20",
  },
  {
    label: "0% - 19%",
    vehicles: 136,
    percentage: 11,
    icon: BatteryWarning,
    color: "bg-red-500",
    iconColor: "text-red-400",
    iconBg: "bg-red-500/20",
  },
];

const BatteryLevelDistribution = () => {
  return (
    <div className=" border border-[#13304D] rounded-xl p-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-white text-lg font-semibold">
          Battery Level Distribution
        </h2>
        <p className="text-gray-400 text-sm">
          Battery status across all vehicles
        </p>
      </div>

      {/* Battery Levels */}
      <div className="space-y-4">
        {batteryLevels.map((item, index) => {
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
                    {item.label}
                  </span>
                </div>

                <div className="text-right">
                  <p className="text-white text-sm font-medium">
                    {item.vehicles}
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

export default BatteryLevelDistribution;