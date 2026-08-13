import { useState } from "react";

const tabs = [
  "General Settings",
  "Security Settings",
  "Email & SMS",
  "Payment Settings",
  "Application Settings",
  "Integration Settings",
  "Backup & Restore",
  "Advanced Settings",
];

export default function SettingsTabs({ active, onChange }) {
  return (
    <div className="overflow-x-auto scrollbar-hide -mx-1">
      <div className="flex gap-1  border border-[#222] rounded-xl p-1 w-max min-w-full">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => onChange?.(t)}
            className={`px-3 py-1.5 text-xs rounded-lg whitespace-nowrap transition-all font-medium ${
              active === t
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-white hover:bg-[#1e1e1e]"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}