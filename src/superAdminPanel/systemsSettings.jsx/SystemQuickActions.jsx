import { Trash2, FileText, Zap, RotateCcw } from "lucide-react";

const actions = [
  {
    label: "Clear Cache",
    icon: <Trash2 className="w-5 h-5 text-green-400" />,
    bg: "bg-green-500/20",
  },
  {
    label: "System Logs",
    icon: <FileText className="w-5 h-5 text-purple-400" />,
    bg: "bg-purple-500/20",
  },
  {
    label: "Optimize DB",
    icon: <Zap className="w-5 h-5 text-orange-400" />,
    bg: "bg-orange-500/20",
  },
  {
    label: "Restart Services",
    icon: <RotateCcw className="w-5 h-5 text-blue-400" />,
    bg: "bg-blue-500/20",
  },
];

export default function QuickActions() {
  return (
    <div className=" border border-[#222] rounded-xl p-4">
      <p className="font-semibold text-sm mb-3">Quick Actions</p>
      <div className="grid grid-cols-2 gap-2">
        {actions.map((a) => (
          <button
            key={a.label}
            className="flex flex-col items-center gap-2 py-4 bg-[#1a1a1a] hover:bg-[#222] border border-[#2a2a2a] rounded-xl text-xs text-gray-300 transition-all"
          >
            <div className={`${a.bg} p-2.5 rounded-xl`}>{a.icon}</div>
            {a.label}
          </button>
        ))}
      </div>
    </div>
  );
}