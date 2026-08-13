import React from "react";

const locationData = [
  {
    city: "Bangalore",
    value: 320,
    percent: "25.5%",
    width: "80%",
    color: "bg-green-500",
  },
  {
    city: "Mumbai",
    value: 280,
    percent: "22.3%",
    width: "70%",
    color: "bg-blue-500",
  },
  {
    city: "Delhi",
    value: 210,
    percent: "16.7%",
    width: "52%",
    color: "bg-purple-500",
  },
  {
    city: "Hyderabad",
    value: 180,
    percent: "14.3%",
    width: "45%",
    color: "bg-orange-500",
  },
  {
    city: "Chennai",
    value: 150,
    percent: "11.9%",
    width: "38%",
    color: "bg-cyan-500",
  },
  {
    city: "Others",
    value: 116,
    percent: "9.3%",
    width: "29%",
    color: "bg-green-400",
  },
];

const VehiclesByLocation = () => {
  return (
    <div className="border border-slate-800 rounded-2xl p-5 h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white text-xl font-semibold">
          Vehicles by Location
        </h2>

        <select className="bg-[#0c1d33] border border-slate-700 text-slate-300 rounded-lg px-3 py-2">
          <option>This Month</option>
        </select>
      </div>

      <div className="space-y-6">
        {locationData.map((item) => (
          <div key={item.city}>
            <div className="flex justify-between mb-2">
              <span className="text-slate-300">
                {item.city}
              </span>

              <span className="text-white text-sm">
                {item.value} ({item.percent})
              </span>
            </div>

            <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${item.color}`}
                style={{ width: item.width }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VehiclesByLocation;