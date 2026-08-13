import { Users, ShieldCheck, UserX, Bike, UserPlus } from "lucide-react";



export default function RecentActivity({activities}) {
    console.log(
  "RecentActivity Data:",
  activities.map(item => item.name)
);
  return (
    <div className="w-full max-w-xs px-4 p b-4">
      <div className=" border border-gray-700/30 rounded-2xl p-4">

        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-semibold text-sm">Recent Activities</h2>
          <button className="text-indigo-400 text-[10px] font-medium hover:text-indigo-300 transition-colors">
            View All
          </button>
        </div>

        {/* Activity List */}
        <div className="flex flex-col gap-3">
          {activities.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="flex items-start gap-3">

                {/* Avatar with icon badge */}
                <div className="relative shrink-0">
                  <div className={`w-8 h-8 rounded-full ${item.avatarBg} flex items-center justify-center text-white text-[10px] font-bold`}>
                    {item.avatar}
                  </div>
                  <div className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full ${item.iconBg} border border-[#0B1220] flex items-center justify-center`}>
                    <Icon size={8} className={item.iconColor} />
                  </div>
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p className="text-gray-300 text-xs leading-snug">{item.desc}</p>
                  <p className="text-gray-600 text-[10px] mt-0.5">{item.time}</p>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}