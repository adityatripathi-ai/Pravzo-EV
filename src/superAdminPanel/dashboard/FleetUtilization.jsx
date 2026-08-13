import { useState, useEffect } from "react";

const STATS = [
  { label: "Total Vehicles",    value: 5650, color: "#60a5fa" },
  { label: "Active Vehicles",   value: 4407, color: "#4ade80" },
  { label: "Inactive Vehicles", value: 893,  color: "#facc15" },
  { label: "Under Maintenance", value: 350,  color: "#f87171" },
];
const FILTERS = ["This Month", "Last Month", "This Year"];
const SIZE = 150, STROKE = 14;
const R = (SIZE - STROKE) / 2;
const CIRC = 2 * Math.PI * R;

function DonutChart({ percent }) {
  return (
    <svg
      width={SIZE} height={SIZE}
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className="-rotate-90 block"
    >
      <circle cx={SIZE/2} cy={SIZE/2} r={R} fill="none"
        stroke="rgba(255,255,255,0.06)" strokeWidth={STROKE} />
      <circle cx={SIZE/2} cy={SIZE/2} r={R} fill="none"
        stroke="#4ade80" strokeWidth={STROKE}
        strokeDasharray={CIRC}
        strokeDashoffset={CIRC * (1 - percent / 100)}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)" }}
      />
    </svg>
  );
}

export default function FleetUtilization() {
  const [filter, setFilter]     = useState("This Month");
  const [open, setOpen]         = useState(false);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className=" border border-white/[0.07] rounded-2xl p-4 w-full font-sans text-white">

      {/* Header */}
      <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
        <h3 className="text-[15px] font-semibold text-[#e8edf2] m-0">Fleet Utilization</h3>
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
                <div key={f}
                  onClick={() => { setFilter(f); setOpen(false); }}
                  className={`px-3.5 py-2 text-xs cursor-pointer transition-colors
                    ${f === filter
                      ? "text-green-400 bg-green-400/[0.08]"
                      : "text-[#9dafc0] hover:bg-white/[0.05]"}`}
                >{f}</div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col sm:flex-row items-center gap-4">

        {/* Donut */}
        <div className="relative flex-shrink-0">
          <DonutChart percent={animated ? 78 : 0} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
            <p className="text-[22px] font-bold text-[#e8edf2] leading-none m-0">78%</p>
            <p className="text-[9.5px] text-[#5a7a99] mt-1 leading-tight m-0">Average<br/>Utilization</p>
            <span className="mt-1 text-[9.5px] text-green-400 font-bold bg-green-400/10 rounded px-1.5 py-0.5 inline-block">
              ↑ 8.4%
            </span>
          </div>
        </div>

        {/* Stats — 2 col on mobile, 1 col on sm+ */}
        <div className="flex-1 grid grid-cols-2 sm:grid-cols-1 gap-2.5 w-full sm:w-auto">
          {STATS.map(stat => (
            <div key={stat.label} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: stat.color }}
                />
                <span className="text-[11.5px] text-[#8fa3b8]">{stat.label}</span>
              </div>
              <span className="text-[12.5px] font-semibold text-[#cdd8e3] ml-2">
                {stat.value.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-4 pt-3 border-t border-white/[0.06]">
        <button className="bg-transparent border-none text-green-400 text-[13px] font-semibold cursor-pointer">
          View Fleet Overview →
        </button>
      </div>
    </div>
  );
}