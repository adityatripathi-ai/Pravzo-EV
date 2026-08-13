import React from "react";
import {
  AlertTriangle,
  BatteryLow,
  Wrench,
  Bell,
  ShieldAlert,
} from "lucide-react";

const alerts = [
  {
    title: "Low Battery Alert",
    message: "23 vehicles have battery below 20%",
    time: "5 mins ago",
    icon: BatteryLow,
    iconColor: "text-orange-400",
    bg: "bg-orange-500/20",
  },
  {
    title: "Maintenance Due",
    message: "12 vehicles require scheduled maintenance",
    time: "15 mins ago",
    icon: Wrench,
    iconColor: "text-purple-400",
    bg: "bg-purple-500/20",
  },
  {
    title: "Vehicle Offline",
    message: "8 vehicles are currently offline",
    time: "25 mins ago",
    icon: ShieldAlert,
    iconColor: "text-cyan-400",
    bg: "bg-cyan-500/20",
  },
  {
    title: "System Alert",
    message: "GPS tracking delayed for 3 vehicles",
    time: "40 mins ago",
    icon: AlertTriangle,
    iconColor: "text-red-400",
    bg: "bg-red-500/20",
  },
];

const AlertsAndNotifications = () => {
  return (
    <div className="border border-slate-800 rounded-2xl p-5 ">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-white text-lg font-semibold">
          Alerts & Notifications
        </h2>

        <Bell className="text-slate-400" size={20} />
      </div>

      <div className="space-y-4">
        {alerts.map((alert, index) => {
          const Icon = alert.icon;

          return (
            <div
              key={index}
              className="flex gap-3 p-3 rounded-xl border border-slate-800 hover:bg-slate-900/40"
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${alert.bg}`}
              >
                <Icon
                  size={18}
                  className={alert.iconColor}
                />
              </div>

              <div className="flex-1">
                <h3 className="text-white text-sm font-medium">
                  {alert.title}
                </h3>

                <p className="text-slate-400 text-xs mt-1">
                  {alert.message}
                </p>

                <p className="text-slate-500 text-xs mt-2">
                  {alert.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <button className="w-full mt-5 py-2 border border-slate-700 rounded-lg text-blue-400 hover:bg-slate-900">
        View All Notifications
      </button>
    </div>
  );
};

export default AlertsAndNotifications;