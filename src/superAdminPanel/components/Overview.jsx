import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const total = 12500

export default function Overview({
  data,
  title,
  width = "max-w-xs",
  height = "h-auto",
}) {
  return (
    <div className={`w-full ${width} px-4 pb-4`}>
      <div
        className={`border border-gray-700/30 rounded-2xl p-4 ${height}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-semibold text-sm">
            {title}
          </h2>

          <select className="appearance-none bg-[#060D1A] border border-gray-700/40 text-gray-400 text-[10px] rounded-lg px-2 py-1 focus:outline-none cursor-pointer">
            <option>This Month</option>
            <option>Last Month</option>
            <option>This Year</option>
          </select>
        </div>

        {/* Donut Chart */}
        <div className="relative w-32 h-32 mx-auto mb-3">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={38}
                outerRadius={56}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={entry.color}
                  />
                ))}
              </Pie>

              <Tooltip
                contentStyle={{
                  background: "#0B1220",
                  border:
                    "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "10px",
                  fontSize: "11px",
                  color: "#fff",
                }}
                formatter={(value, name) => [
                  value.toLocaleString(),
                  name,
                ]}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p className="text-white font-bold text-base leading-tight">
              {total.toLocaleString()}
            </p>

            <p className="text-gray-400 text-[9px]">
              Total
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-col gap-2">
          {data.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: item.color }}
                />

                <span className="text-gray-400 text-xs">
                  {item.name}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-white text-xs font-semibold">
                  {item.value.toLocaleString()}
                </span>

                <span className="text-gray-500 text-[10px]">
                  ({item.percent})
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}