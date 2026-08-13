import React from "react";
import {
  BatteryLow,
  Wrench,
  ShieldAlert,
  FilePlus2,
} from "lucide-react";


const alerts = [
  {
    icon: BatteryLow,
    title: "76 vehicles have low battery",
    desc: "Require immediate attention",
    time: "5 mins ago",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
  },
  {
    icon: Wrench,
    title: "48 vehicles in maintenance",
    desc: "Check maintenance schedule",
    time: "15 mins ago",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
  },
  {
    icon: ShieldAlert,
    title: "150 vehicles out of service",
    desc: "Check and resolve issues",
    time: "1 hour ago",
    iconBg: "bg-cyan-500/20",
    iconColor: "text-cyan-400",
  },
  {
    icon: FilePlus2,
    title: "32 new vehicles added this month",
    desc: "View newly registered vehicles",
    time: "2 hours ago",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
  },
];

const  AlertsAndNotifications = () => {
  return (
    <div className="border border-slate-800 rounded-2xl p-5 w-[300px]">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-white text-lg font-semibold">
          Alerts & Notifications
        </h2>

        <button className="text-blue-400 text-sm hover:text-blue-300">
          View All
        </button>
      </div>

      <div className="space-y-5">
        {alerts.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="flex items-start justify-between gap-3"
            >
              <div className="flex gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.iconBg}`}
                >
                  <Icon
                    size={18}
                    className={item.iconColor}
                  />
                </div>

                <div>
                  <h3 className="text-white text-sm">
                    {item.title}
                  </h3>

                  <p className="text-slate-400 text-xs mt-1">
                    {item.desc}
                  </p>
                </div>
              </div>

              <span className="text-slate-500 text-xs whitespace-nowrap">
                {item.time}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AlertsAndNotifications;