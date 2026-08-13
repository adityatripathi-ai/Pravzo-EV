import React, { useState } from "react";
import { Calendar, ChevronDown, SlidersHorizontal, RefreshCw } from "lucide-react";

const AnalyticsFilterBar = () => {
  const [dateRange] = useState("01 May 2024 – 31 May 2024");
  const [report, setReport] = useState("All Reports");
  const [branch, setBranch] = useState("All Branches");
  const [partner, setPartner] = useState("All Partners");

  const reportOptions  = ["All Reports", "Financial Report", "Operational Report", "User Report", "Fleet Report"];
  const branchOptions  = ["All Branches", "Lucknow Main Branch", "Delhi Central Branch", "Noida Sector 62", "Kanpur Branch", "Jaipur Branch"];
  const partnerOptions = ["All Partners", "Partner A", "Partner B", "Partner C"];

  const SelectDropdown = ({ value, onChange, options }) => (
    <div className="relative flex-1">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none border border-gray-700/40 text-gray-300 text-[11px] rounded-xl pl-3 pr-7 py-2 focus:outline-none focus:border-indigo-500/50 cursor-pointer hover:border-gray-600/60 transition-colors"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
    </div>
  );

  return (
    <div className="flex items-center gap-2 w-full">
      {/* Date Range — fixed width */}
      <div className="flex items-center gap-2 bg-[#0B1220] border border-gray-700/40 rounded-xl px-3 py-2 cursor-pointer hover:border-gray-600/60 transition-colors whitespace-nowrap flex-shrink-0">
        <Calendar size={13} className="text-gray-500" />
        <span className="text-gray-300 text-[11px]">{dateRange}</span>
        <ChevronDown size={12} className="text-gray-500" />
      </div>

      {/* Dropdowns — flex-1 each to fill remaining space equally */}
      <SelectDropdown value={report}  onChange={setReport}  options={reportOptions} />
      <SelectDropdown value={branch}  onChange={setBranch}  options={branchOptions} />
      <SelectDropdown value={partner} onChange={setPartner} options={partnerOptions} />

      {/* Filters Button */}
      <button className="flex items-center gap-1.5 bg-[#0B1220] border border-gray-700/40 text-gray-300 text-[11px] rounded-xl px-3 py-2 hover:border-gray-600/60 transition-colors cursor-pointer whitespace-nowrap flex-shrink-0">
        <SlidersHorizontal size={13} className="text-gray-500" />
        <span>Filters</span>
        <ChevronDown size={12} className="text-gray-500" />
      </button>

      {/* Refresh */}
      <button className="flex items-center justify-center bg-[#0B1220] border border-gray-700/40 rounded-xl p-2 hover:border-gray-600/60 hover:text-white text-gray-500 transition-colors cursor-pointer flex-shrink-0">
        <RefreshCw size={13} />
      </button>
    </div>
  );
};

export default AnalyticsFilterBar;