import { useState } from "react";
import {
  CalendarDays,
  CreditCard,
  MapPin,
  Bell,
  BarChart2,
  Wrench,
} from "lucide-react";
import { Toggle } from "./ui";

const defaultModules = [
  {
    key: "booking",
    label: "Booking Module",
    desc: "Manage all booking operations",
    icon: <CalendarDays className="w-4 h-4 text-white" />,
    color: "bg-blue-500",
    on: true,
  },
  {
    key: "payment",
    label: "Payment Module",
    desc: "Handle payments & transactions",
    icon: <CreditCard className="w-4 h-4 text-white" />,
    color: "bg-green-500",
    on: true,
  },
  {
    key: "tracking",
    label: "Live Tracking",
    desc: "Real-time tracking & monitoring",
    icon: <MapPin className="w-4 h-4 text-white" />,
    color: "bg-orange-500",
    on: true,
  },
  {
    key: "notif",
    label: "Notifications",
    desc: "System notifications & alerts",
    icon: <Bell className="w-4 h-4 text-white" />,
    color: "bg-purple-500",
    on: true,
  },
  {
    key: "reports",
    label: "Reports Module",
    desc: "Analytics & reporting system",
    icon: <BarChart2 className="w-4 h-4 text-white" />,
    color: "bg-blue-600",
    on: true,
  },
  {
    key: "maintenance",
    label: "Maintenance Module",
    desc: "Vehicle maintenance tracking",
    icon: <Wrench className="w-4 h-4 text-white" />,
    color: "bg-yellow-500",
    on: true,
  },
];

export default function SystemModules() {
  const [modules, setModules] = useState(defaultModules);

  const toggle = (key) =>
    setModules((prev) =>
      prev.map((m) => (m.key === key ? { ...m, on: !m.on } : m))
    );

  return (
    <div className=" border border-[#222] rounded-xl p-5">
      <p className="font-semibold text-sm mb-0.5">System Modules</p>
      <p className="text-xs text-gray-500 mb-4">
        Enable or disable platform modules and features
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {modules.map((m) => (
          <div
            key={m.key}
            className=" border border-[#2a2a2a] rounded-xl p-3 flex flex-col gap-2"
          >
            <div
              className={`w-9 h-9 rounded-lg ${m.color} flex items-center justify-center`}
            >
              {m.icon}
            </div>
            <p className="text-xs font-semibold leading-tight">{m.label}</p>
            <p className="text-[10px] text-gray-500 leading-tight">{m.desc}</p>
            <div className="flex items-center justify-between mt-auto pt-1">
              <span
                className={`text-[10px] font-medium ${
                  m.on ? "text-green-400" : "text-gray-500"
                }`}
              >
                {m.on ? "Enabled" : "Disabled"}
              </span>
              <Toggle on={m.on} onChange={() => toggle(m.key)} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}