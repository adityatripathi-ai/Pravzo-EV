import { CheckCircle2, AlertTriangle, Info } from "lucide-react";

const logs = [
  {
    type: "success",
    msg: "System backup completed successfully",
    time: "Today, 02:30 AM",
  },
  {
    type: "warning",
    msg: "High memory usage detected on server",
    time: "Today, 01:15 AM",
  },
  {
    type: "info",
    msg: "Database optimization completed",
    time: "Yesterday, 11:45 PM",
  },
  {
    type: "success",
    msg: "SSL certificate renewed successfully",
    time: "Yesterday, 10:30 PM",
  },
];

const iconMap = {
  success: <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />,
  warning: <AlertTriangle className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />,
  info: <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />,
};

export default function SystemActions() {
  return (
    <div className=" border border-[#222] rounded-xl p-4">
      <p className="font-semibold text-sm mb-3">System Actions</p>

      <div className="flex flex-col">
        {logs.map((log, i) => (
          <div
            key={i}
            className={`flex gap-2.5 py-2.5 ${
              i !== logs.length - 1 ? "border-b border-[#1e1e1e]" : ""
            }`}
          >
            {iconMap[log.type]}
            <div>
              <p className="text-xs text-white leading-snug">{log.msg}</p>
              <p className="text-[10px] text-gray-500 mt-0.5">{log.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}