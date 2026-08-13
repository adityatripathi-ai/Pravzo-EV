import React from "react";
import {
  Wallet,
  CircleDollarSign,
  ArrowUpCircle,
  RotateCcw,
  Lock,
} from "lucide-react";

const financeData = [
  {
    title: "Opening Balance",
    value: "₹ 12,45,600",
    icon: Wallet,
    color: "text-green-400",
    bg: "bg-green-500/20",
  },
  {
    title: "Net Collections",
    value: "₹ 46,32,150",
    icon: CircleDollarSign,
    color: "text-cyan-400",
    bg: "bg-cyan-500/20",
  },
  {
    title: "Total Payouts",
    value: "₹ 28,45,600",
    icon: ArrowUpCircle,
    color: "text-blue-400",
    bg: "bg-blue-500/20",
  },
  {
    title: "Refunds Issued",
    value: "₹ 67,800",
    icon: RotateCcw,
    color: "text-red-400",
    bg: "bg-red-500/20",
  },
];

const FinanceSummary = () => {
  return (
    <div className="w-full max-w-xs px-4 pb-4">
      <div className="border border-gray-700/30 rounded-2xl p-4">

        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-semibold text-sm">Finance Summary</h2>
          <select className="appearance-none bg-[#060D1A] border border-gray-700/40 text-gray-400 text-[10px] rounded-lg px-2 py-1 focus:outline-none cursor-pointer">
            <option>This Month</option>
            <option>Last Month</option>
            <option>This Year</option>
          </select>
        </div>

        {/* Summary Items */}
        <div className="space-y-3">
          {financeData.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className={`flex h-7 w-7 items-center justify-center rounded-full ${item.bg}`}>
                    <Icon className={`h-3.5 w-3.5 ${item.color}`} />
                  </div>
                  <span className="text-gray-400 text-[11px]">{item.title}</span>
                </div>
                <span className="text-white text-[11px] font-medium">{item.value}</span>
              </div>
            );
          })}
        </div>

        {/* Divider */}
        <div className="my-3 border-t border-gray-700/30" />

        {/* Closing Balance */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-500/20">
              <Lock className="h-3.5 w-3.5 text-green-400" />
            </div>
            <span className="text-white text-[11px] font-semibold">Closing Balance</span>
          </div>
          <span className="text-green-400 text-sm font-bold">₹ 29,64,350</span>
        </div>

      </div>
    </div>
  );
};

export default FinanceSummary;