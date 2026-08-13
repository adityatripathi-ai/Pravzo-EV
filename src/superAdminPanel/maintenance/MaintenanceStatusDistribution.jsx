// MaintenanceStatusDistribution.jsx

import Overview from "../components/Overview";

const data = [
  {
    name: "Completed",
    value: 298,
    percent: "47.2%",
    color: "#22c55e",
  },
  {
    name: "Scheduled",
    value: 208,
    percent: "32.9%",
    color: "#2563eb",
  },
  {
    name: "In Progress",
    value: 86,
    percent: "13.6%",
    color: "#a855f7",
  },
  {
    name: "Overdue",
    value: 42,
    percent: "6.6%",
    color: "#ef4444",
  },
];

const TOTAL = 632;

export default function MaintenanceStatusDistribution() {
  return (
    <Overview
      data={data}
      title="Maintenance Status Distribution"
      total={TOTAL}
      width="max-w-lg"
      height="h-[360px]"
    />
  );
}