import { Info } from "lucide-react";

const rows = [
  { label: "Platform Version", value: "v2.4.1" },
  { label: "Build Version", value: "2024.05.31.1" },
  { label: "Environment", value: "Production" },
  { label: "Server Name", value: "pravzo-server-01" },
  { label: "PHP Version", value: "8.2.14" },
  { label: "Database Version", value: "MySQL 8.0.32" },
  { label: "Last Updated", value: "31 May 2024, 10:30 AM" },
];

export default function SystemInformation() {
  return (
    <div className=" border border-[#222] rounded-xl p-4">
      <p className="font-semibold text-sm mb-3 flex items-center gap-1.5">
        System Information
        <Info className="w-3.5 h-3.5 text-gray-500" />
      </p>

      <div className="flex flex-col">
        {rows.map((row, i) => (
          <div
            key={row.label}
            className={`flex justify-between items-center py-2 text-xs ${
              i !== rows.length - 1 ? "border-b border-[#1e1e1e]" : ""
            }`}
          >
            <span className="text-gray-400">{row.label}</span>
            <span className="text-white font-medium text-right ml-2">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}