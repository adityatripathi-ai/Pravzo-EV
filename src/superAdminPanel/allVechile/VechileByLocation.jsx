import React from "react";
import { MapPin } from "lucide-react";

const locations = [
  {
    city: "Bangalore",
    vehicles: 320,
    percentage: 25.5,
    color: "bg-green-500",
  },
  {
    city: "Mumbai",
    vehicles: 280,
    percentage: 22.3,
    color: "bg-blue-500",
  },
  {
    city: "Delhi",
    vehicles: 210,
    percentage: 16.7,
    color: "bg-purple-500",
  },
  {
    city: "Hyderabad",
    vehicles: 180,
    percentage: 14.3,
    color: "bg-orange-500",
  },
  {
    city: "Chennai",
    vehicles: 150,
    percentage: 11.9,
    color: "bg-cyan-500",
  },
  {
    city: "Others",
    vehicles: 116,
    percentage: 9.3,
    color: "bg-emerald-500",
  },
];

const VehiclesByLocation = () => {
  return (
    <div className=" border border-[#13304D] rounded-xl p-4 h-full overflow-hidden flex flex-col">
      {/* Header */}
      <div className="mb-4 shrink-0">
        <h2 className="text-white text-lg font-semibold">
          Vehicles by Location
        </h2>
        <p className="text-gray-400 text-sm">
          Distribution across all branches
        </p>
      </div>

      {/* Location List */}
      <div className="space-y-2 overflow-y-auto flex-1 pr-1">
        {locations.map((item, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-slate-800 shrink-0">
                  <MapPin size={14} className="text-slate-400" />
                </div>
                <span className="text-gray-300 text-sm">{item.city}</span>
              </div>

              <div className="text-right shrink-0">
                <p className="text-white text-sm font-medium">{item.vehicles}</p>
                <p className="text-xs text-gray-400">{item.percentage}%</p>
              </div>
            </div>

            <div className="w-full bg-[#13304D] rounded-full h-1.5">
              <div
                className={`${item.color} h-1.5 rounded-full transition-all duration-500`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VehiclesByLocation;