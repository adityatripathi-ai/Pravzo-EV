import React from "react";
import {
  FileWarning,
  ShieldAlert,
  FileClock,
  AlertTriangle,
} from "lucide-react";

const expiringDocuments = [
  {
    document: "Insurance",
    count: 278,
    percentage: 32,
    icon: ShieldAlert,
    color: "bg-red-500",
    iconColor: "text-red-400",
    iconBg: "bg-red-500/20",
  },
  {
    document: "Pollution Certificate",
    count: 245,
    percentage: 28,
    icon: FileClock,
    color: "bg-orange-500",
    iconColor: "text-orange-400",
    iconBg: "bg-orange-500/20",
  },
  {
    document: "Fitness Certificate",
    count: 198,
    percentage: 23,
    icon: FileWarning,
    color: "bg-yellow-500",
    iconColor: "text-yellow-400",
    iconBg: "bg-yellow-500/20",
  },
  {
    document: "Road Tax",
    count: 144,
    percentage: 17,
    icon: AlertTriangle,
    color: "bg-purple-500",
    iconColor: "text-purple-400",
    iconBg: "bg-purple-500/20",
  },
];

const TopExpiringDocuments = () => {
  return (
    <div className="border border-[#13304D] rounded-xl p-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-white text-lg font-semibold">
          Top Expiring Documents
        </h2>
        <p className="text-gray-400 text-sm">
          Documents requiring immediate attention
        </p>
      </div>

      {/* Documents */}
      <div className="space-y-4">
        {expiringDocuments.map((item, index) => {
          const Icon = item.icon;

          return (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.iconBg}`}
                  >
                    <Icon
                      size={16}
                      className={item.iconColor}
                    />
                  </div>

                  <span className="text-gray-300 text-sm">
                    {item.document}
                  </span>
                </div>

                <div className="text-right">
                  <p className="text-white text-sm font-medium">
                    {item.count}
                  </p>
                  <p className="text-xs text-gray-400">
                    {item.percentage}%
                  </p>
                </div>
              </div>

              <div className="w-full bg-[#13304D] rounded-full h-2">
                <div
                  className={`${item.color} h-2 rounded-full`}
                  style={{
                    width: `${item.percentage}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TopExpiringDocuments;