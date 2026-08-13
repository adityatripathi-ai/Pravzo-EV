import React from "react";

const partners = [
  {
    rank: 1,
    name: "Rohit Singh",
    commission: "₹1,25,450",
    rate: "15.5%",
    avatar: "https://i.pravatar.cc/40?img=1",
  },
  {
    rank: 2,
    name: "Priya Sharma",
    commission: "₹1,15,230",
    rate: "14.8%",
    avatar: "https://i.pravatar.cc/40?img=5",
  },
  {
    rank: 3,
    name: "Amit Verma",
    commission: "₹95,680",
    rate: "13.2%",
    avatar: "https://i.pravatar.cc/40?img=3",
  },
  {
    rank: 4,
    name: "Vikram Singh",
    commission: "₹85,420",
    rate: "12.5%",
    avatar: "https://i.pravatar.cc/40?img=8",
  },
  {
    rank: 5,
    name: "Neha Gupta",
    commission: "₹75,230",
    rate: "11.8%",
    avatar: "https://i.pravatar.cc/40?img=9",
  },
];

const TopEarningPartners = () => {
  return (
    <div className=" border border-slate-800 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-white text-lg font-semibold">
          Top Earning Partners
        </h2>

        <select className="bg-[#0c1d33] border border-slate-700 text-slate-300 rounded-lg px-3 py-2 text-sm">
          <option>This Month</option>
        </select>
      </div>

      <div className="space-y-4">
        {partners.map((partner) => (
          <div
            key={partner.rank}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="text-slate-400 w-4">
                {partner.rank}
              </span>

              <img
                src={partner.avatar}
                alt={partner.name}
                className="w-8 h-8 rounded-full"
              />

              <span className="text-slate-200 text-sm">
                {partner.name}
              </span>
            </div>

            <div className="text-right">
              <p className="text-white text-sm font-medium">
                {partner.commission}
              </p>

              <p className="text-green-400 text-xs">
                {partner.rate}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button className="mt-5 text-blue-400 text-sm hover:text-blue-300">
        View All Partners →
      </button>
    </div>
  );
};

export default TopEarningPartners;