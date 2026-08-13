import React from "react";
import {
  Building2,
  MapPin,
  Warehouse,
  Store,
} from "lucide-react";

const documentBranches = [
  {
    branch: "Bangalore",
    documents: 1820,
    percentage: 29,
    icon: Building2,
    color: "bg-green-500",
    iconColor: "text-green-400",
    iconBg: "bg-green-500/20",
  },
  {
    branch: "Mumbai",
    documents: 1545,
    percentage: 25,
    icon: MapPin,
    color: "bg-blue-500",
    iconColor: "text-blue-400",
    iconBg: "bg-blue-500/20",
  },
  {
    branch: "Delhi",
    documents: 1380,
    percentage: 22,
    icon: Warehouse,
    color: "bg-orange-500",
    iconColor: "text-orange-400",
    iconBg: "bg-orange-500/20",
  },
  {
    branch: "Hyderabad",
    documents: 1503,
    percentage: 24,
    icon: Store,
    color: "bg-purple-500",
    iconColor: "text-purple-400",
    iconBg: "bg-purple-500/20",
  },
];

const DocumentsByBranch = () => {
  return (
    <div className="border border-[#13304D] rounded-xl p-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-white text-lg font-semibold">
          Documents By Branch
        </h2>
        <p className="text-gray-400 text-sm">
          Distribution of vehicle documents across branches
        </p>
      </div>

      {/* Branches */}
      <div className="space-y-4">
        {documentBranches.map((branch, index) => {
          const Icon = branch.icon;

          return (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${branch.iconBg}`}
                  >
                    <Icon
                      size={16}
                      className={branch.iconColor}
                    />
                  </div>

                  <span className="text-gray-300 text-sm">
                    {branch.branch}
                  </span>
                </div>

                <div className="text-right">
                  <p className="text-white text-sm font-medium">
                    {branch.documents.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-400">
                    {branch.percentage}%
                  </p>
                </div>
              </div>

              <div className="w-full bg-[#13304D] rounded-full h-2">
                <div
                  className={`${branch.color} h-2 rounded-full`}
                  style={{
                    width: `${branch.percentage}%`,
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

export default DocumentsByBranch;