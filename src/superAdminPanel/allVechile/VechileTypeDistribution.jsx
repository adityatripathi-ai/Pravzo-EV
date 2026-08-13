import React from "react";
import {
  Car,
  Truck,
  Bus,
  Bike,
} from "lucide-react";

const vehicleTypes = [
  {
    type: "Cars",
    count: 520,
    percentage: 41,
    icon: Car,
    color: "bg-green-500",
    iconColor: "text-green-400",
    iconBg: "bg-green-500/20",
  },
  {
    type: "Trucks",
    count: 310,
    percentage: 25,
    icon: Truck,
    color: "bg-blue-500",
    iconColor: "text-blue-400",
    iconBg: "bg-blue-500/20",
  },
  {
    type: "Buses",
    count: 185,
    percentage: 15,
    icon: Bus,
    color: "bg-orange-500",
    iconColor: "text-orange-400",
    iconBg: "bg-orange-500/20",
  },
  {
    type: "Bikes",
    count: 241,
    percentage: 19,
    icon: Bike,
    color: "bg-purple-500",
    iconColor: "text-purple-400",
    iconBg: "bg-purple-500/20",
  },
];

const VehicleTypeDistribution = () => {
  return (
    <div className=" border border-[#13304D] rounded-xl p-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-white text-lg font-semibold">
          Vehicle Type Distribution
        </h2>
        <p className="text-gray-400 text-sm">
          Distribution by vehicle category
        </p>
      </div>

      {/* Types */}
      <div className="space-y-4">
        {vehicleTypes.map((vehicle, index) => {
          const Icon = vehicle.icon;

          return (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${vehicle.iconBg}`}
                  >
                    <Icon
                      size={16}
                      className={vehicle.iconColor}
                    />
                  </div>

                  <span className="text-gray-300 text-sm">
                    {vehicle.type}
                  </span>
                </div>

                <div className="text-right">
                  <p className="text-white text-sm font-medium">
                    {vehicle.count}
                  </p>
                  <p className="text-xs text-gray-400">
                    {vehicle.percentage}%
                  </p>
                </div>
              </div>

              <div className="w-full bg-[#13304D] rounded-full h-2">
                <div
                  className={`${vehicle.color} h-2 rounded-full`}
                  style={{
                    width: `${vehicle.percentage}%`,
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

export default VehicleTypeDistribution;