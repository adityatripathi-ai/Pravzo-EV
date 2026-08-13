// LiveActivity.jsx

import {
  CalendarCheck,
  IndianRupee,
  Users,
  Bike,
  Wallet,
} from "lucide-react";

const activities = [
  {
    title: "New booking received",
    sub: "BK-2025-001823",
    time: "2 min ago",
    icon: CalendarCheck,
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-400",
  },
  {
    title: "Payment successful",
    sub: "₹350.00 received",
    time: "5 min ago",
    icon: IndianRupee,
    iconBg: "bg-green-500/10",
    iconColor: "text-green-400",
  },
  {
    title: "New user registered",
    sub: "Rahul Kumar",
    time: "8 min ago",
    icon: Users,
    iconBg: "bg-purple-500/10",
    iconColor: "text-purple-400",
  },
  {
    title: "Vehicle added",
    sub: "Pravazo X1",
    time: "15 min ago",
    icon: Bike,
    iconBg: "bg-orange-500/10",
    iconColor: "text-orange-400",
  },
  {
    title: "Payout processed",
    sub: "₹12,450 to Amit Riders",
    time: "30 min ago",
    icon: Wallet,
    iconBg: "bg-cyan-500/10",
    iconColor: "text-cyan-400",
  },
];

export default function LiveActivity() {
  return (
    <div className=" border border-[#13304D] rounded-xl p-4 h-full">

      <div className="flex justify-between mb-4">
        <h2 className="text-white font-semibold">Live Activity</h2>
        <button className="text-green-400 text-sm">View All →</button>
      </div>

      <div className="space-y-3">
        {activities.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="flex items-start justify-between border-b border-[#13304D] pb-3 last:border-0 last:pb-0"
            >
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${item.iconBg}`}>
                  <Icon size={15} className={item.iconColor} />
                </div>
                <div>
                  <p className="text-white text-sm">{item.title}</p>
                  <p className="text-gray-500 text-xs">{item.sub}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-gray-500 text-xs">{item.time}</span>
                <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}