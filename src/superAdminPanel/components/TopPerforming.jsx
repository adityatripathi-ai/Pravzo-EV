

export default function TopPerforming({branches,title}) {
  return (
    <div className="w-full max-w-xs px-4 pb-4">
      <div className=" border border-[#13304D] rounded-xl p-4">

        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-white text-sm font-semibold">
            {title}
          </h3>

          <button className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors">
            This Month
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>

        {/* Branches */}
        <div className="space-y-4">
          {branches.map((branch) => (
            <div key={branch.rank}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="w-4 text-[11px] text-gray-500 font-medium">
                    {branch.rank}
                  </span>

                  <span className="text-[12px] text-gray-200 font-medium">
                    {branch.name}
                  </span>
                </div>
                <div className="flex item-centre gap-2">

                <span className="text-[12px] text-gray-300 font-medium">
                  {branch.amount}
                </span>
                <span className="text-[12px] text-gray-300 font-medium">
                  {branch.revenue}
                </span>
                </div>
              </div>

              <div className="ml-7 h-[4px] bg-[#0E2A45] rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 rounded-full transition-all duration-500"
                  style={{ width: `${branch.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}