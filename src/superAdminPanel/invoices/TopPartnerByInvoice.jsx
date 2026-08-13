import React from "react";

const partners = [
  {
    rank: 1,
    name: "Rohit Singh",
    amount: "₹8,45,000",
  },
  {
    rank: 2,
    name: "Priya Sharma",
    amount: "₹7,85,400",
  },
  {
    rank: 3,
    name: "Amit Verma",
    amount: "₹5,65,000",
  },
  {
    rank: 4,
    name: "Vikram Singh",
    amount: "₹4,82,100",
  },
  {
    rank: 5,
    name: "Neha Gupta",
    amount: "₹3,75,200",
  },
];

const TopPartnersByInvoice = () => {
  return (
    <div className="text-sm border border-slate-800 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-white text-sm font-semibold">
          Top Partners by Invoice
        </h2>

        <select className=" border border-slate-700 text-slate-300 text-sm rounded-lg px-3 py-2">
          <option>This Month</option>
        </select>
      </div>

      <div className="space-y-4">
        {partners.map((partner) => (
          <div
            key={partner.rank}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <span className="text-slate-400 text-sm w-4">
                {partner.rank}
              </span>

              <span className="text-white text-sm">
                {partner.name}
              </span>
            </div>

            <span className="text-slate-300 font-medium">
              {partner.amount}
            </span>
          </div>
        ))}
      </div>

      <button className="mt-5 text-blue-400 text-sm hover:text-blue-300 transition">
        View All Partners →
      </button>
    </div>
  );
};

export default TopPartnersByInvoice;