import React from "react";

const summaryData = [
  {
    label: "Total Invoices",
    value: "₹24,75,680",
  },
  {
    label: "Total Paid",
    value: "₹18,42,300",
  },
  {
    label: "Total Pending",
    value: "₹4,85,230",
  },
  {
    label: "Total Overdue",
    value: "₹1,28,150",
  },
  {
    label: "Total Partial",
    value: "₹85,000",
  },
  {
    label: "Average Invoice Value",
    value: "₹10,078.90",
  },
];

const InvoiceSummary = () => {
  return (
    <div className=" border border-slate-800 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-white text-sm font-semibold">
          Invoice Summary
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

export default InvoiceSummary;