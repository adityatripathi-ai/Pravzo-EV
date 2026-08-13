import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Select } from "./ui";

const defaultPolicies = [
  { key: "inactivity", label: "User Inactivity Duration", value: "2 Years" },
  { key: "booking", label: "Booking Data Retention", value: "5 Years" },
  { key: "log", label: "Log Data Retention", value: "1 Year" },
];

const options = ["6 Months", "1 Year", "2 Years", "3 Years", "5 Years", "10 Years"];

export default function DataRetention() {
  const [policies, setPolicies] = useState(defaultPolicies);

  const set = (key) => (val) =>
    setPolicies((prev) =>
      prev.map((p) => (p.key === key ? { ...p, value: val } : p))
    );

  return (
    <div className=" border border-[#222] rounded-xl p-4 flex flex-col h-full">
      <p className="font-semibold text-sm mb-0.5">Data Retention</p>
      <p className="text-xs text-gray-500 mb-4">
        Configure data retention policies
      </p>

      <div className="flex flex-col gap-3 flex-1">
        {policies.map((p) => (
          <div key={p.key}>
            <p className="text-xs text-gray-400 mb-1">{p.label}</p>
            <Select
              value={p.value}
              options={options}
              onChange={set(p.key)}
            />
          </div>
        ))}
      </div>

      <button className="mt-4 flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors w-fit">
        View Retention Policy <ArrowRight className="w-3 h-3" />
      </button>
    </div>
  );
}