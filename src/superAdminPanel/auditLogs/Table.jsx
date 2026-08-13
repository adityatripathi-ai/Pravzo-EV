import { useState } from "react";
import {
  Search, SlidersHorizontal, ChevronDown,
  Eye, Pencil, Trash2, MoreVertical, ChevronLeft,
  ChevronRight, ChevronsLeft, ChevronsRight, List,
} from "lucide-react";

// ─── Badge style maps ─────────────────────────────────────────────────────────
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

// ── Audit Log: Role badge map ──────────────────────────────────────────────────
const auditRoleBadge = {
  "Super Admin":      "bg-violet-500/20 text-violet-400 border border-violet-500/30",
  "Branch Admin":     "bg-orange-500/20 text-orange-400 border border-orange-500/30",
  "Finance Manager":  "bg-pink-500/20 text-pink-400 border border-pink-500/30",
  "Admin":            "bg-teal-500/20 text-teal-400 border border-teal-500/30",
  "Branch Manager":   "bg-orange-500/20 text-orange-400 border border-orange-500/30",
  "System":           "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30",
  "Guest":            "bg-gray-500/20 text-gray-400 border border-gray-500/30",
};

// ── Audit Log: Module badge map ────────────────────────────────────────────────
const moduleBadge = {
  "Authentication":      "bg-blue-500/20 text-blue-400 border border-blue-500/30",
  "Branch Management":   "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30",
  "Payments & Finance":  "bg-amber-500/20 text-amber-400 border border-amber-500/30",
  "Fleet Management":    "bg-red-500/20 text-red-400 border border-red-500/30",
  "Booking Management":  "bg-purple-500/20 text-purple-400 border border-purple-500/30",
  "System Settings":     "bg-teal-500/20 text-teal-400 border border-teal-500/30",
  "Security":            "bg-red-500/20 text-red-400 border border-red-500/30",
  "Admin Management":    "bg-violet-500/20 text-violet-400 border border-violet-500/30",
  "Reports & Analytics": "bg-green-500/20 text-green-400 border border-green-500/30",
};

// ── Audit Log: Status badge map ────────────────────────────────────────────────
const logStatusBadge = {
  Success:  "bg-green-500/20 text-green-400",
  Failed:   "bg-red-500/20 text-red-400",
  Detected: "bg-yellow-500/20 text-yellow-400",
};

// ─── Cell renderer ─────────────────────────────────────────────────────────────
function RenderCell({ type, value, row }) {
  switch (type) {

    // ── Existing UserTable cell types ──────────────────────────────────────────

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

    // ── New AuditLogTable cell types ───────────────────────────────────────────

    // Monospace Log ID  e.g. "LOG125430"
    case "logId":
      return (
        <span className="text-gray-400 text-xs font-mono">{value}</span>
      );

    // User cell: avatar + name + email  (audit logs store email on row directly)
    case "auditUser":
      return (
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-full ${row.avatarBg} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
            {row.avatar}
          </div>
          <div className="min-w-0">
            <p className="text-white font-medium text-sm truncate">{row.name}</p>
            <p className="text-gray-500 text-xs truncate">{row.email}</p>
          </div>
        </div>
      );

    // Role badge — uses auditRoleBadge map
    case "auditRole":
      return (
        <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${auditRoleBadge[value] ?? "bg-gray-500/20 text-gray-400"}`}>
          {value}
        </span>
      );

    // Action + sub-action  (primary / secondary text)
    case "logAction":
      return (
        <>
          <p className="text-gray-300 text-sm">{row.action}</p>
          <p className="text-gray-500 text-xs">{row.actionSub}</p>
        </>
      );

    // Module badge — uses moduleBadge map
    case "moduleTag":
      return (
        <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${moduleBadge[value] ?? "bg-gray-500/20 text-gray-400"}`}>
          {value}
        </span>
      );

    // Details — truncated with title tooltip
    case "logDetail":
      return (
        <p className="text-gray-400 text-xs truncate max-w-[180px]" title={value}>
          {value}
        </p>
      );

    // IP Address — monospace
    case "ipAddress":
      return (
        <span className="text-gray-400 text-xs font-mono">{value}</span>
      );

    // Audit log status  (Success / Failed / Detected)
    case "logStatus":
      return (
        <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${logStatusBadge[value] ?? "bg-gray-500/20 text-gray-400"}`}>
          {value}
        </span>
      );

    // Audit log action buttons  (View + Details only — no edit/delete for logs)
    case "logActions":
      return (
        <div className="flex items-center gap-1">
          <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 transition-colors" title="View">
            <Eye size={15} />
          </button>
          <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors" title="Details">
            <List size={15} />
          </button>
        </div>
      );

    default:
      return <span className="text-gray-300 text-sm">{value}</span>;
  }
}

// ─── Main Table Component ──────────────────────────────────────────────────────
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

  // ── Filter + Search ────────────────────────────────────────────────────────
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

  // ── Select ─────────────────────────────────────────────────────────────────
  const rowKey = (row) => row.id ?? row.logId;

  const toggleSelect = (key) =>
    setSelected((prev) =>
      prev.includes(key) ? prev.filter((i) => i !== key) : [...prev, key]
    );

  const toggleAll = () =>
    setSelected(selected.length === data.length ? [] : data.map(rowKey));

  return (
    <div className="w-full border-[#13304D] rounded-xl px-4 sm:px-6 pb-6">
      <div className="border border-gray-700/30 rounded-2xl overflow-hidden">

        {/* ── Search + Filters ── */}
        <div className="p-4 border-b border-gray-700/30 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
                  <th
                    key={col.key + col.type}
                    className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap"
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr
                  key={rowKey(row)}
                  className="border-b border-gray-700/20 hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(rowKey(row))}
                      onChange={() => toggleSelect(rowKey(row))}
                      className="w-4 h-4 rounded border-gray-600 accent-indigo-500 cursor-pointer"
                    />
                  </td>
                  {columns.map((col) => (
                    <td key={col.key + col.type} className="px-4 py-3">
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
            <div key={rowKey(row)} className="p-4 hover:bg-white/[0.02] transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${row.avatarBg} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                    {row.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{row.name}</p>
                    <p className="text-gray-500 text-xs">{row.logId ?? `ID: ${row.id}`}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 transition-colors">
                    <Eye size={14} />
                  </button>
                  <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
                    <List size={14} />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {columns
                  .filter((c) => !["user", "auditUser", "actions", "logActions"].includes(c.type))
                  .map((col) => (
                    <div key={col.key + col.type}>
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
            {[1, 2, 3, "...", 12543].map((p, i) => (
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