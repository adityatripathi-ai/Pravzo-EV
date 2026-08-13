import React from 'react'

const ExpirySummary = ({summaryData}) => {
  return (
    <div>
       <div className="border border-slate-800 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-white text-sm font-semibold">
          Document Expiry Summary
        </h2>

        <select className="bg-[#0c1d33] border border-slate-700 text-slate-300 text-sm rounded-lg px-3 py-2">
          <option>This Month</option>
        </select>
      </div>

      <div className="space-y-4">
        {summaryData.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between"
          >
            <span className="text-slate-400 text-sm">
              {item.label}
            </span>

            <span
              className={`font-medium ${
                item.label.includes("0 - 7")
                  ? "text-red-500"
                  : item.label.includes("8 - 30")
                  ? "text-orange-400"
                  : item.label.includes("31 - 90")
                  ? "text-yellow-400"
                  : item.label.includes("Expired")
                  ? "text-red-500"
                  : "text-green-400"
              }`}
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
    </div>
  )
}

export default ExpirySummary
