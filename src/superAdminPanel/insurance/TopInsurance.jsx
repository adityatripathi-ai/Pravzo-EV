import React from "react";
import {
  Shield,
  Building2,
  Landmark,
  BadgeIndianRupee,
} from "lucide-react";

const topInsurances = [
  {
    company: "ICICI Lombard",
    policies: 412,
    percentage: 36,
    icon: Shield,
    color: "bg-green-500",
    iconColor: "text-green-400",
    iconBg: "bg-green-500/20",
  },
  {
    company: "HDFC ERGO",
    policies: 298,
    percentage: 26,
    icon: Building2,
    color: "bg-blue-500",
    iconColor: "text-blue-400",
    iconBg: "bg-blue-500/20",
  },
  {
    company: "Bajaj Allianz",
    policies: 256,
    percentage: 22,
    icon: Landmark,
    color: "bg-orange-500",
    iconColor: "text-orange-400",
    iconBg: "bg-orange-500/20",
  },
  {
    company: "SBI General",
    policies: 176,
    percentage: 16,
    icon: BadgeIndianRupee,
    color: "bg-purple-500",
    iconColor: "text-purple-400",
    iconBg: "bg-purple-500/20",
  },
];

const TopInsurance = () => {
  return (
    <div className="border border-[#13304D] rounded-xl p-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-white text-lg font-semibold">
          Top Insurance Providers
        </h2>
        <p className="text-gray-400 text-sm">
          Distribution of insurance policies by provider
        </p>
      </div>

      {/* Insurance Companies */}
      <div className="space-y-4">
        {topInsurances.map((insurance, index) => {
          const Icon = insurance.icon;

          return (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${insurance.iconBg}`}
                  >
                    <Icon
                      size={16}
                      className={insurance.iconColor}
                    />
                  </div>

                  <span className="text-gray-300 text-sm">
                    {insurance.company}
                  </span>
                </div>

                <div className="text-right">
                  <p className="text-white text-sm font-medium">
                    {insurance.policies.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-400">
                    {insurance.percentage}%
                  </p>
                </div>
              </div>

              <div className="w-full bg-[#13304D] rounded-full h-2">
                <div
                  className={`${insurance.color} h-2 rounded-full`}
                  style={{
                    width: `${insurance.percentage}%`,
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

export default TopInsurance;