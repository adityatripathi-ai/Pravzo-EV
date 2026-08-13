import {
  Download, Plus, ChevronRight, Home
} from "lucide-react";

export default function StatesCards({ cards, title }) {
  return (
    <div className="w-full border-[#13304D] rounded-xl p-4 sm:p-6">

      {/* Breadcrumb + Buttons Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">

        {/* Breadcrumb */}
        <div className="flex items-center gap-1 text-sm">
          <span className="text-gray-400 hover:text-white cursor-pointer flex items-center gap-1 transition-colors">
            <Home size={14} />
            Dashboard
          </span>
          <ChevronRight size={14} className="text-gray-600" />
          <span className="text-white font-medium">{title}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl border border-gray-600/50 text-gray-300 hover:text-white hover:border-gray-400/70 bg-[#0B1220] hover:bg-[#111827] transition-all duration-200 text-sm font-medium">
            <Download size={15} />
            <span>Export Users</span>
          </button>

          <button className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-green-500 hover:bg-green-400 text-white transition-all duration-200 text-sm font-semibold shadow-lg shadow-green-500/20">
            <Plus size={15} />
            <span>Add New User</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="flex flex-wrap sm:flex-nowrap gap-3">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              style={{ flex: "1 1 calc(50% - 6px)", minWidth: "140px" }}
              className={`bg-black border ${card.border} rounded-2xl p-3 hover:scale-[1.02] transition-all duration-300 cursor-pointer sm:flex-1 sm:min-w-0`}
            >
              {/* Icon */}
              <div className="mb-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${card.iconBg}`}>
                  <Icon className={card.iconColor} size={18} />
                </div>
              </div>

              {/* Title */}
              <p className="text-gray-400 text-xs mb-1 truncate">{card.title}</p>

              {/* Value */}
              <h2 className="text-white text-xl font-bold leading-tight mb-1">
                {card.value}
              </h2>

              {/* Subtitle */}
              <p className={`text-xs font-medium truncate ${card.subtitleColor}`}>
                {card.subtitle}
              </p>
            </div>
          );
        })}
      </div>

    </div>
  );
}