import React from "react";

const summaryData = [
  {
    label: "Total Tax Collected",
    value: "₹4,85,230",
  },
  {
    label: "CGST Collected",
    value: "₹1,21,308",
  },
  {
    label: "SGST Collected",
    value: "₹1,21,308",
  },
  {
    label: "IGST Collected",
    value: "₹2,42,614",
  },
  {
    label: "TDS Deducted",
    value: "₹45,670",
  },
  {
    label: "Total Returns Filed",
    value: "14",
  },
  {
    label: "Total Pending",
    value: "3",
  },
  {
    label: "Total Overdue",
    value: "1",
  },
];

const TaxSummary = () => {
  return (
    <div className="border border-slate-800 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-white text-sm font-semibold">
          Tax Summary
        </h2>

        <select className="bg-[#0c1d33] border border-slate-700 text-slate-300 text-sm rounded-lg px-3 py-2">
          <option>This Month</option>
        </select>
      </div>

      <div className="space-y-4">
        {summaryData.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between"
          >
            <span className="text-slate-400 text-sm">
              {item.label}
            </span>

            <span className="text-white font-medium">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaxSummary;