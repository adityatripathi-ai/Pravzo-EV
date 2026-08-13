import React from "react";

const returnsData = [
  {
    returnType: "GSTR-1 (May 2024)",
    due: "Due in 5 days",
    color: "bg-red-600",
  },
  {
    returnType: "GSTR-3B (May 2024)",
    due: "Due in 14 days",
    color: "bg-orange-500",
  },
  {
    returnType: "TDS Return (Q1 FY24-25)",
    due: "Due in 39 days",
    color: "bg-blue-600",
  },
];

const UpcomingReturns = () => {
  return (
    <div className="border border-slate-800 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-white text-sm font-semibold">
          Upcoming Returns
        </h2>

        <select className="bg-[#0c1d33] border border-slate-700 text-slate-300 text-sm rounded-lg px-3 py-2">
          <option>This Month</option>
        </select>
      </div>

      <div className="space-y-4">
        {returnsData.map((item) => (
          <div
            key={item.returnType}
            className="flex items-center justify-between"
          >
            <span className="text-slate-300 text-sm">
              {item.returnType}
            </span>

            <span
              className={`${item.color} text-white text-xs px-3 py-1 rounded-md font-medium`}
            >
              {item.due}
            </span>
          </div>
        ))}

        <button className="text-blue-400 text-sm font-medium hover:text-blue-300 transition-colors">
          View All Returns →
        </button>
      </div>
    </div>
  );
};

export default UpcomingReturns;