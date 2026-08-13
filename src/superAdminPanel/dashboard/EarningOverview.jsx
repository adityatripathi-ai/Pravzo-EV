import { useState, useEffect } from "react";

const BAR_HEIGHTS = [
  0.4,0.6,0.5,0.7,0.8,0.55,0.65,0.9,0.7,0.6,
  0.75,0.85,0.65,0.5,0.7,0.9,0.8,0.6,0.55,0.75,
  0.85,0.7,0.65,0.8,0.9,0.75,0.6,0.7,0.85,0.95,1.0,
];
const FILTERS  = ["This Month", "Last Month", "This Year"];
const X_LABELS = ["01 May", "08 May", "15 May", "22 May", "31 May"];
const CHART_H  = 100;

export default function EarningsOverview() {
  const [filter, setFilter]     = useState("This Month");
  const [open, setOpen]         = useState(false);
  const [animated, setAnimated] = useState(false);
  const [tooltip, setTooltip]   = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className=" border border-white/[0.07] rounded-2xl p-4 w-full font-sans text-white">

      {/* Header */}
      <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
        <h3 className="text-[15px] font-semibold text-[#e8edf2] m-0">Earnings Overview</h3>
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

      {/* Amount */}
      <div className="mb-4">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-2xl font-bold text-[#e8edf2]">₹18,42,300</span>
          <span className="text-xs font-semibold text-green-400 bg-green-400/10 rounded-md px-2 py-0.5">
            ↑ 14.6%
          </span>
        </div>
        <p className="text-[11px] text-[#5a7a99] mt-0.5 m-0">vs last month</p>
      </div>

      {/* Bar Chart */}
      <div className="flex gap-1.5">

        {/* Y-axis */}
        <div className="flex flex-col justify-between pb-0.5" style={{ height: CHART_H }}>
          {["3L", "2L", "1L", "0"].map(l => (
            <span key={l} className="text-[10px] text-[#3d5570] leading-none">{l}</span>
          ))}
        </div>

        {/* Bars */}
        <div className="flex-1 flex items-end gap-0.5 relative" style={{ height: CHART_H }}>
          {[0, 1, 2, 3].map(i => (
            <div key={i}
              className="absolute left-0 right-0 border-t border-white/[0.04] pointer-events-none"
              style={{ top: `${(i / 3) * 100}%` }}
            />
          ))}

          {BAR_HEIGHTS.map((h, idx) => {
            const barH = animated ? h * CHART_H : 2;
            const hovered = tooltip === idx;
            return (
              <div key={idx}
                className="flex-1 flex flex-col items-center justify-end h-full relative"
                onMouseEnter={() => setTooltip(idx)}
                onMouseLeave={() => setTooltip(null)}
                onTouchStart={() => setTooltip(idx)}
                onTouchEnd={() => setTimeout(() => setTooltip(null), 1200)}
              >
                {hovered && (
                  <div
                    className="absolute left-1/2 -translate-x-1/2 bg-[#1a2f45] border border-green-400/30 rounded-md px-1.5 py-0.5 text-[10px] text-green-400 font-semibold whitespace-nowrap z-20"
                    style={{ bottom: barH + 6 }}
                  >
                    {idx + 1} May
                  </div>
                )}
                <div
                  className="w-full rounded-sm"
                  style={{
                    height: `${barH}px`,
                    background: hovered
                      ? "linear-gradient(180deg,#86efac,#4ade80)"
                      : "linear-gradient(180deg,#22c55e,#16a34a)",
                    transition: `height 0.8s cubic-bezier(0.4,0,0.2,1) ${idx * 0.015}s`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* X-axis labels */}
      <div className="flex justify-between mt-1.5 ml-6">
        {X_LABELS.map(l => (
          <span key={l} className="text-[10px] text-[#3d5570]">{l}</span>
        ))}
      </div>

      {/* Footer */}
      <div className="text-center mt-3 pt-3 border-t border-white/[0.06]">
        <button className="bg-transparent border-none text-green-400 text-[13px] font-semibold cursor-pointer">
          View Earnings Overview →
        </button>
      </div>
    </div>
  );
}