import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const summaryData = [
  {
    label: "Total Vehicles",
    value: "1,256",
  },
  {
    label: "Active Vehicles",
    value: "982",
  },
  {
    label: "Inactive Vehicles",
    value: "124",
  },
  {
    label: "In Maintenance",
    value: "48",
  },
  {
    label: "Low Battery",
    value: "76",
  },
  {
    label: "Out of Service",
    value: "150",
  },
  {
    label: "Registered This Month",
    value: "32",
  },
];

const SummaryOfVechile = () => {
  return (
    <div className="border border-slate-800 rounded-2xl p-4 w-[300px] h-[250px]">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-white text-lg font-semibold">
          Vehicle Summary
        </h2>

        <select className=" border border-slate-700 text-slate-300 text-xs rounded-lg px-2 py-1">
          <option>This Month</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4 h-[180px]">
        {/* Left Side */}
        <div className="space-y-2 text-xs">
          {summaryData.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between"
            >
              <span className="text-slate-400">
                {item.label}
              </span>

              <span className="text-white font-medium">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex flex-col items-center justify-center">
          <div className="w-28 h-28">
            <CircularProgressbar
              value={78.1}
              text="78.1%"
              styles={buildStyles({
                pathColor: "#22c55e",
                trailColor: "#1e293b",
                textColor: "#ffffff",
              })}
            />
          </div>

          <p className="text-slate-300 text-xs mt-2">
            Active Vehicles
          </p>

          <p className="text-green-400 text-xs mt-1">
            ↑ 8.3% from last month
          </p>
        </div>
      </div>
    </div>
  );
};

export default SummaryOfVechile;