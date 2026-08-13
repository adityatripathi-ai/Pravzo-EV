import {
  AreaChart, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid
} from "recharts";



const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0B1220] border border-gray-700/40 rounded-xl px-3 py-2">
        <p className="text-gray-400 text-[10px] mb-0.5">{label}</p>
        <p className="text-white text-xs font-bold">
          {payload[0].value.toLocaleString()} users
        </p>
      </div>
    );
  }
  return null;
};

export default function Growth({data,title}) {
  return (
    <div className="w-full max-w-xs px-4 pb-4">
      <div className="border border-gray-700/30 rounded-2xl p-4">
 
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-semibold text-sm">{title}</h2>
          <select className="appearance-none bg-[#060D1A] border border-gray-700/40 text-gray-400 text-[10px] rounded-lg px-2 py-1 focus:outline-none cursor-pointer">
            <option>This Month</option>
            <option>Last Month</option>
            <option>This Year</option>
          </select>
        </div>

        {/* Y axis labels */}
        <div className="flex justify-between px-1 mb-1">
          {["15K", "10K", "5K", "0"].map((l) => (
            <span key={l} className="text-gray-600 text-[9px]">{l}</span>
          ))}
        </div>

        {/* Chart */}
        <div className="h-36">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
              <defs>
                <linearGradient id="userGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.05)"
                vertical={false}
              />
              <XAxis
                dataKey="date"
                tick={{ fill: "#6b7280", fontSize: 9 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#6b7280", fontSize: 9 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="users"
                stroke="#6366f1"
                strokeWidth={2}
                fill="url(#userGrad)"
                dot={{ fill: "#6366f1", r: 3, strokeWidth: 0 }}
                activeDot={{ r: 5, fill: "#818cf8", strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Peak value */}
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-700/30">
          <span className="text-gray-500 text-[10px]">Peak this month</span>
          <span className="text-indigo-400 text-xs font-bold">12,458</span>
        </div>

      </div>
    </div>
  );
}