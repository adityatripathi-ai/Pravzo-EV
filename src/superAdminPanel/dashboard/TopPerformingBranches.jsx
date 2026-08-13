import { useState } from "react";

const branches = [
  { id: 1, name: "MG Road, Bangalore",      bookings: 1245, revenue: "₹3,45,800", growth: 19.6 },
  { id: 2, name: "Koramangala, Bangalore",  bookings: 1102, revenue: "₹2,98,450", growth: 14.3 },
  { id: 3, name: "Indiranagar, Bangalore",  bookings: 980,  revenue: "₹2,45,300", growth: 12.6 },
  { id: 4, name: "Whitefield, Bangalore",   bookings: 875,  revenue: "₹2,10,750", growth: 11.2 },
  { id: 5, name: "HSR Layout, Bangalore",   bookings: 763,  revenue: "₹1,85,450", growth: 9.7  },
];

const FILTERS = ["This Month", "Last Month", "This Year"];

export default function TopPerformingBranches() {
  const [filter, setFilter] = useState("This Month");
  const [open, setOpen] = useState(false);

  return (
    <div className=" border border-white/[0.07] rounded-2xl p-4 w-full font-sans text-white">

      {/* Header */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h3 className="text-[15px] font-semibold text-[#e8edf2] m-0">
          Top Performing Branches
        </h3>
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-1.5 bg-white/[0.06] border border-white/10 rounded-lg text-[#9dafc0] text-xs px-3 py-1 cursor-pointer"
          >
            {filter}
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
              <path d="M1 1L5 5L9 1" stroke="#9dafc0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          {open && (
            <div className="absolute top-[110%] right-0 bg-[#1a2535] border border-white/10 rounded-lg overflow-hidden z-10 min-w-[130px]">
              {FILTERS.map(f => (
                <div
                  key={f}
                  onClick={() => { setFilter(f); setOpen(false); }}
                  className={`px-3.5 py-2 text-xs cursor-pointer transition-colors
                    ${f === filter
                      ? "text-green-400 bg-green-400/[0.08]"
                      : "text-[#9dafc0] hover:bg-white/[0.05]"
                    }`}
                >
                  {f}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full border-collapse text-[12.5px]">
          <thead>
            <tr>
              {["#", "BRANCH", "BOOKINGS", "REVENUE", "GROWTH"].map((h, i) => (
                <th
                  key={h}
                  className={`py-2 px-2.5 text-[#4d6a82] text-[11px] font-semibold tracking-wider border-b border-white/[0.06]
                    ${i === 0 ? "text-center" : i >= 2 ? "text-right" : "text-left"}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {branches.map(b => (
              <tr key={b.id} className="hover:bg-white/[0.03] transition-colors cursor-default">
                <td className="text-center py-2.5 px-2.5 text-[#4d6a82] font-semibold">{b.id}</td>
                <td className="py-2.5 px-2.5 text-[#cdd8e3] font-medium">{b.name}</td>
                <td className="text-right py-2.5 px-2.5 text-[#9dafc0]">{b.bookings.toLocaleString()}</td>
                <td className="text-right py-2.5 px-2.5 text-[#cdd8e3] font-medium">{b.revenue}</td>
                <td className="text-right py-2.5 px-2.5 text-green-400 font-semibold">↑ {b.growth}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Rows */}
      <div className="sm:hidden flex flex-col">
        {branches.map(b => (
          <div key={b.id} className="flex justify-between items-center py-2.5 border-b border-white/[0.06]">
            <div>
              <p className="text-[13px] font-semibold text-[#cdd8e3] mb-0.5">
                {b.id}. {b.name}
              </p>
              <p className="text-[11px] text-[#5a7a99]">{b.bookings.toLocaleString()} bookings</p>
            </div>
            <div className="text-right">
              <p className="text-[13px] font-semibold text-[#cdd8e3]">{b.revenue}</p>
              <p className="text-[11px] text-green-400 font-semibold mt-0.5">↑ {b.growth}%</p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="text-center mt-3.5 pt-3 border-t border-white/[0.06]">
        <button className="bg-transparent border-none text-green-400 text-[13px] font-semibold cursor-pointer">
          View All Branches →
        </button>
      </div>
    </div>
  );
}