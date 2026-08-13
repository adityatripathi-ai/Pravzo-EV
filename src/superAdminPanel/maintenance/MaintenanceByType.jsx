// MaintenanceByType.jsx

import Overview from "../components/Overview";

const data = [
  {
    name: "General Service",
    value: 232,
    percent: "36.7%",
    color: "#22c55e",
  },
  {
    name: "Battery Check",
    value: 156,
    percent: "24.7%",
    color: "#2563eb",
  },
  {
    name: "Tyre Replacement",
    value: 120,
    percent: "19.0%",
    color: "#f59e0b",
  },
  {
    name: "Brake Inspection",
    value: 68,
    percent: "10.8%",
    color: "#a855f7",
  },
  {
    name: "Motor Check",
    value: 56,
    percent: "8.8%",
    color: "#06b6d4",
  },
];

const TOTAL = 632;

const MaintenanceByType = () => {
  return (
    <Overview
      title="Maintenance By Type"
      data={data}
      total={TOTAL}
      width="max-w-lg"
      height="h-[360px]"
    />
  );
};

export default MaintenanceByType;