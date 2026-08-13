// MaintenanceByPriority.jsx

import Overview from "../components/Overview";

const data = [
  {
    name: "High",
    value: 256,
    percent: "40.5%",
    color: "#ef4444",
  },
  {
    name: "Medium",
    value: 268,
    percent: "42.4%",
    color: "#f59e0b",
  },
  {
    name: "Low",
    value: 108,
    percent: "17.1%",
    color: "#22c55e",
  },
];

const TOTAL = 632;

const MaintenanceByPriority = () => {
  return (
    <Overview
      title="Maintenance By Priority"
      data={data}
      total={TOTAL}
      width="max-w-lg"
      height="h-[360px]"
    />
  );
};

export default MaintenanceByPriority;