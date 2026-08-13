import { UserPlus, Download, ShieldCheck, Bell } from "lucide-react";




export default function QuickActions({actions}) {
    console.log(actions);
    
  return (
    <div className="w-full max-w-xs px-4 pb-4">
      <div className=" border border-gray-700/30 rounded-2xl p-4">

        {/* Header */}
        <h2 className="text-white font-semibold text-sm mb-3">Quick Actions</h2>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-2 gap-2">
          {actions.map((action, index) => {
            const Icon = action.icon;
            
  console.log("Icon:", Icon);
            return (
              <button
                key={index}
                className={` border ${action.border} rounded-xl p-3 flex flex-col items-center gap-2 hover:scale-[1.03] hover:brightness-110 transition-all duration-200 cursor-pointer`}
              >
                <div className={`w-8 h-8 rounded-lg ${action.iconBg} flex items-center justify-center`}>
                  <Icon size={15} className={action.iconColor} />
                </div>
                <span className="text-gray-300 text-[10px] font-medium text-center leading-tight">
                  {action.label}
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}