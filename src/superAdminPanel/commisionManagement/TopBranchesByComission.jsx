import React from "react";

const branches = [
  {
    rank: 1,
    name: "Lucknow Central",
    commission: "₹2,45,680",
    growth: "+18.5%",
  },
  {
    rank: 2,
    name: "Gorakhpur City",
    commission: "₹2,10,450",
    growth: "+15.2%",
  },
  {
    rank: 3,
    name: "Kanpur Hub",
    commission: "₹1,85,320",
    growth: "+12.8%",
  },
  {
    rank: 4,
    name: "Varanasi Branch",
    commission: "₹1,52,900",
    growth: "+10.4%",
  },
  {
    rank: 5,
    name: "Prayagraj Center",
    commission: "₹1,28,750",
    growth: "+8.6%",
  },
];

export default function TopBranchesByCommission() {
  return (
    <div className=" border border-slate-800 rounded-2xl p-5">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-white text-lg font-semibold">
          Top Branches by Commission
        </h2>

        <button className="text-blue-400 text-sm">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {branches.map((branch) => (
          <div
            key={branch.rank}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="text-slate-500 w-4">
                #{branch.rank}
              </span>

              <div>
                <p className="text-white text-sm font-medium">
                  {branch.name}
                </p>

                <p className="text-green-400 text-xs">
                  {branch.growth}
                </p>
              </div>
            </div>

            <p className="text-white font-semibold">
              {branch.commission}
            </p>
          </div>
        ))}
      </div>
        <button className="mt-5 text-blue-400 text-sm hover:text-blue-300">
        View All Partners →
      </button>
    </div>
  );
}