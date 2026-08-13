import { useState } from "react";
import { Settings } from "lucide-react";
import { Toggle } from "./ui";

export default function MaintenanceMode() {
  const [on, setOn] = useState(false);

  return (
    <div className="bg-[#111] border border-[#222] rounded-xl p-4 flex flex-col h-full">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-semibold text-sm">Maintenance Mode</p>
          <p className="text-xs text-gray-500 mt-0.5">
            Put the platform in maintenance mode
          </p>
        </div>
        <Toggle on={on} onChange={setOn} />
      </div>

      <div className="flex flex-col items-center justify-center flex-1 py-4">
        <div className="w-16 h-16  border border-[#2a2a2a] rounded-full flex items-center justify-center mb-3">
          <Settings className="w-8 h-8 text-gray-500" />
        </div>
        <p className="font-medium text-sm text-center">
          Maintenance mode is currently{" "}
          <span className={on ? "text-red-400" : "text-green-400"}>
            {on ? "ON" : "OFF"}
          </span>
        </p>
        <p className="text-xs text-gray-500 text-center mt-1">
          {on
            ? "Platform is under maintenance"
            : "Platform is accessible to all users"}
        </p>
      </div>
    </div>
  );
}