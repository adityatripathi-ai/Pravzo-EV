import { useState } from "react";
import {
  Search, SlidersHorizontal, ChevronDown,
  Eye, Pencil, Trash2, MoreVertical, ChevronLeft,
  ChevronRight, ChevronsLeft, ChevronsRight
} from "lucide-react";

// ─── Badge style maps ────────────────────────────────────────────────────────
const roleBadge = {
  Rider:    "bg-blue-500/20 text-blue-400 border border-blue-500/30",
  Partner:  "bg-orange-500/20 text-orange-400 border border-orange-500/30",
  Customer: "bg-teal-500/20 text-teal-400 border border-teal-500/30",
  Admin:    "bg-purple-500/20 text-purple-400 border border-purple-500/30",
};

const statusBadge = {
  Active:   "bg-green-500/20 text-green-400",
  Blocked:  "bg-red-500/20 text-red-400",
  Inactive: "bg-gray-500/20 text-gray-400",
};
const transactionTypeBadge = {
  "Ride Payment": "bg-green-500/20 text-green-400 border border-green-500/30",
  Payout: "bg-blue-500/20 text-blue-400 border border-blue-500/30",
  Refund: "bg-red-500/20 text-red-400 border border-red-500/30",
  Subscription: "bg-purple-500/20 text-purple-400 border border-purple-500/30",
  Expense: "bg-orange-500/20 text-orange-400 border border-orange-500/30",
  Invoice: "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30",
  Settlement: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
  Adjustment: "bg-gray-500/20 text-gray-400 border border-gray-500/30",
};

const moduleBadge = {
  Transactions: "bg-blue-500/20 text-blue-400 border border-blue-500/30",
  "Payout Management": "bg-purple-500/20 text-purple-400 border border-purple-500/30",
  "Refund Management": "bg-red-500/20 text-red-400 border border-red-500/30",
  "Expense Management": "bg-orange-500/20 text-orange-400 border border-orange-500/30",
  "Invoice Management": "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30",
  Settlements: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
};

const financeStatusBadge = {
  Success: "bg-green-500/20 text-green-400",
  Refunded: "bg-blue-500/20 text-blue-400",
  Pending: "bg-yellow-500/20 text-yellow-400",
  Failed: "bg-red-500/20 text-red-400",
};

const kycBadge = {
  Verified: "bg-green-500/10 text-green-400 border border-green-500/30",
  Pending:  "bg-yellow-500/10 text-yellow-400 border border-yellow-500/30",
  Rejected: "bg-red-500/10 text-red-400 border border-red-500/30",
};

const kycDot = {
  Verified: "bg-green-400",
  Pending:  "bg-yellow-400",
  Rejected: "bg-red-400",
};

// ─── Cell renderer ────────────────────────────────────────────────────────────
// Har column ke liye "type" define hoga UserTable mein,
// Table.jsx sirf us type ke hisaab se render karega.
function RenderCell({ type, value, row }) {
  switch (type) {
    case "transactionType":
  return (
    <span
      className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
        transactionTypeBadge[value] ||
        "bg-gray-500/20 text-gray-400"
      }`}
    >
      {value}
    </span>
  );
  case "payoutActions":
  return (
    <div className="flex items-center gap-1">
      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 transition-colors">
        <Eye size={15} />
      </button>
      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-200 hover:bg-white/10 transition-colors">
        <MoreVertical size={15} />
      </button>
    </div>
  );

case "module":
  return (
    <span
      className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
        moduleBadge[value] ||
        "bg-gray-500/20 text-gray-400"
      }`}
    >
      {value}
    </span>
  );

case "financeStatus":
  return (
    <span
      className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
        financeStatusBadge[value] ||
        "bg-gray-500/20 text-gray-400"
      }`}
    >
      {value}
    </span>
  );
    case "user":
      return (
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-full ${row.avatarBg} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
            {row.avatar}
          </div>
          <div>
            <p className="text-white font-medium text-sm">{row.name}</p>
            <p className="text-gray-500 text-xs">ID: {row.id}</p>
          </div>
        </div>
      );

    case "emailPhone":
      return (
        <>
          <p className="text-gray-300 text-sm">{row.email}</p>
          <p className="text-gray-500 text-xs">{row.phone}</p>
        </>
      );

    case "role":
      return (
        <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${roleBadge[value] ?? "bg-gray-500/20 text-gray-400"}`}>
          {value}
        </span>
      );

    case "status":
      return (
        <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${statusBadge[value] ?? "bg-gray-500/20 text-gray-400"}`}>
          {value}
        </span>
      );

    case "kyc":
      return (
        <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold w-fit ${kycBadge[value] ?? ""}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${kycDot[value] ?? "bg-gray-400"}`}></span>
          {value}
        </span>
      );

    case "dateTime":
      return (
        <>
          <p className="text-gray-300 text-sm">{row.joined}</p>
          <p className="text-gray-500 text-xs">{row.time}</p>
        </>
      );
      case "maintenanceStatus": {
  const maintenanceStatusMap = {
    "In Progress": "bg-blue-500/20 text-blue-400",
    "Scheduled":   "bg-purple-500/20 text-purple-400",
    "Completed":   "bg-green-500/20 text-green-400",
    "Overdue":     "bg-red-500/20 text-red-400",
    "Cancelled":   "bg-gray-500/20 text-gray-400",
  };
  return (
    <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${maintenanceStatusMap[value] ?? "bg-gray-500/20 text-gray-400"}`}>
      {value}
    </span>
  );
}

case "maintenancePriority": {
  const priorityMap = {
    High:   "bg-red-500/20 text-red-400 border border-red-500/30",
    Medium: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
    Low:    "bg-green-500/20 text-green-400 border border-green-500/30",
  };
  return (
    <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${priorityMap[value] ?? "bg-gray-500/20 text-gray-400"}`}>
      {value}
    </span>
  );
}

case "maintenanceCost":
  return (
    <span className="text-white text-sm font-semibold">{value}</span>
  );

    case "actions":
      return (
        <div className="flex items-center gap-1">
          <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 transition-colors">
            <Eye size={15} />
          </button>
          <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-yellow-400 hover:bg-yellow-500/10 transition-colors">
            <Pencil size={15} />
          </button>
          <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors">
            <Trash2 size={15} />
          </button>
          <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
            <MoreVertical size={15} />
          </button>
        </div>
      );

    default:
      // Plain text fallback
      return <span className="text-gray-300 text-sm">{value}</span>;
  }
}

// ─── Main Table Component ─────────────────────────────────────────────────────
/**
 * Props:
 *  - data         : array of row objects
 *  - columns      : [{ key, label, type }]
 *                    key    → row[key] value pass hoga
 *                    label  → thead heading
 *                    type   → RenderCell ka switch case
 *  - filters      : [{ key, label, options: ["All X", "opt1", ...] }]
 *  - searchKeys   : row ke jinhe search karna hai, e.g. ["name","email","phone"]
 *  - totalCount   : pagination ke liye total records count (string/number)
 */
export default function Table({
  data = [],
  columns = [],
  filters = [],
  searchKeys = ["name"],
  totalCount = 0,
}) {
  const [search, setSearch] = useState("");
  const [filterState, setFilterState] = useState(
    () => Object.fromEntries(filters.map((f) => [f.key, f.options[0]]))
  );
  const [selected, setSelected] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  // ── Filter + Search ──────────────────────────────────────────────
  const filtered = data.filter((row) => {
    const matchSearch = searchKeys.some((k) =>
      String(row[k] ?? "").toLowerCase().includes(search.toLowerCase())
    );
    const matchFilters = filters.every((f) => {
      const activeVal = filterState[f.key];
      return activeVal === f.options[0] || row[f.key] === activeVal;
    });
    return matchSearch && matchFilters;
  });

  // ── Select ───────────────────────────────────────────────────────
  const toggleSelect = (id) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );

  const toggleAll = () =>
    setSelected(selected.length === data.length ? [] : data.map((u) => u.id));

  return (
    <div className="w-full h-[700px] border-[#13304D] rounded-xl px-4 sm:px-6 pb-6 overflow-auto hide-scroll ">
      <div className="border border-gray-700/30 rounded-2xl overflow-hidden">

        {/* ── Search + Filters ── */}
        <div className="p-4 border-b border-gray-700/30 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-full sm:max-w-xs">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#060D1A] border border-gray-700/40 rounded-xl pl-9 pr-4 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 transition-colors"
            />
          </div>

          {/* Dynamic Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((f) => (
              <div key={f.key} className="relative">
                <select
                  value={filterState[f.key]}
                  onChange={(e) =>
                    setFilterState((prev) => ({ ...prev, [f.key]: e.target.value }))
                  }
                  className="appearance-none bg-[#060D1A] border border-gray-700/40 text-gray-300 text-sm rounded-xl px-3 py-2 pr-8 focus:outline-none focus:border-indigo-500/50 cursor-pointer"
                >
                  {f.options.map((o) => <option key={o}>{o}</option>)}
                </select>
                <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>
            ))}

            <button className="flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-700/40 bg-[#060D1A] text-gray-300 text-sm hover:border-indigo-500/50 transition-colors">
              <SlidersHorizontal size={14} />
              <span>Filters</span>
              <span className="w-2 h-2 rounded-full bg-green-400"></span>
            </button>
          </div>
        </div>

        {/* ── Desktop Table ── */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-700/30">
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selected.length === data.length && data.length > 0}
                    onChange={toggleAll}
                    className="w-4 h-4 rounded border-gray-600 accent-indigo-500 cursor-pointer"
                  />
                </th>
                {columns.map((col) => (
                  <th key={col.key} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row.id} className="border-b border-gray-700/20 hover:bg-white/[0.02] transition-colors">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(row.id)}
                      onChange={() => toggleSelect(row.id)}
                      className="w-4 h-4 rounded border-gray-600 accent-indigo-500 cursor-pointer"
                    />
                  </td>
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3">
                      <RenderCell type={col.type} value={row[col.key]} row={row} />
                    </td>
                  ))}
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={columns.length + 1} className="px-4 py-10 text-center text-gray-500 text-sm">
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ── Mobile Cards ── */}
        <div className="md:hidden divide-y divide-gray-700/30">
          {filtered.map((row) => (
            <div key={row.id} className="p-4 hover:bg-white/[0.02] transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${row.avatarBg} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                    {row.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{row.name}</p>
                    <p className="text-gray-500 text-xs">ID: {row.id}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 transition-colors"><Eye size={14} /></button>
                  <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-yellow-400 hover:bg-yellow-500/10 transition-colors"><Pencil size={14} /></button>
                  <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"><Trash2 size={14} /></button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {columns
                  .filter((c) => !["user", "actions"].includes(c.type))
                  .map((col) => (
                    <div key={col.key}>
                      <p className="text-gray-500 mb-1">{col.label}</p>
                      <RenderCell type={col.type} value={row[col.key]} row={row} />
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Pagination ── */}
        <div className="p-4 border-t border-gray-700/30 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">
            Showing 1 to {filtered.length} of{" "}
            <span className="text-gray-300 font-medium">{totalCount.toLocaleString()}</span> records
          </p>

          <div className="flex items-center gap-1">
            <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-30" disabled>
              <ChevronsLeft size={15} />
            </button>
            <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-30" disabled>
              <ChevronLeft size={15} />
            </button>
            {[1, 2, 3, "...", 156].map((p, i) => (
              <button
                key={i}
                onClick={() => typeof p === "number" && setCurrentPage(p)}
                className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                  p === currentPage
                    ? "bg-indigo-600 text-white"
                    : p === "..."
                    ? "text-gray-500 cursor-default"
                    : "text-gray-400 hover:text-white hover:bg-white/10"
                }`}
              >
                {p}
              </button>
            ))}
            <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
              <ChevronRight size={15} />
            </button>
            <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
              <ChevronsRight size={15} />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-gray-500 text-sm">10 / page</span>
            <ChevronDown size={13} className="text-gray-500" />
          </div>
        </div>

      </div>
    </div>
  );
}