import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Toggle } from "./ui";

const defaultSettings = [
  { key: "allowReg", label: "Allow User Registration", on: true },
  { key: "emailVerif", label: "Email Verification Required", on: true },
  { key: "phoneVerif", label: "Phone Verification Required", on: true },
  { key: "autoApprove", label: "Auto Approve Users", on: false },
];

export default function RegistrationSettings() {
  const [settings, setSettings] = useState(defaultSettings);

  const toggle = (key) =>
    setSettings((prev) =>
      prev.map((s) => (s.key === key ? { ...s, on: !s.on } : s))
    );

  return (
    <div className=" border border-[#222] rounded-xl p-4 flex flex-col h-full">
      <p className="font-semibold text-sm mb-0.5">Registration Settings</p>
      <p className="text-xs text-gray-500 mb-4">
        Manage user registration preferences
      </p>

      <div className="flex flex-col gap-3 flex-1">
        {settings.map((s) => (
          <div
            key={s.key}
            className="flex items-center justify-between gap-2"
          >
            <span className="text-xs text-gray-300">{s.label}</span>
            <Toggle on={s.on} onChange={() => toggle(s.key)} />
          </div>
        ))}
      </div>

      <button className="mt-4 flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors w-fit">
        Manage Registration Fields <ArrowRight className="w-3 h-3" />
      </button>
    </div>
  );
}