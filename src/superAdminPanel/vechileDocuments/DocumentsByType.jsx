// DocumentsByType.jsx

import Overview from "../components/Overview";

const data = [
  {
    name: "RC",
    value: 1256,
    percent: "20.1%",
    color: "#22c55e",
  },
  {
    name: "Insurance",
    value: 1256,
    percent: "20.1%",
    color: "#3b82f6",
  },
  {
    name: "PUC",
    value: 1180,
    percent: "18.9%",
    color: "#a855f7",
  },
  {
    name: "Fitness",
    value: 980,
    percent: "15.7%",
    color: "#f59e0b",
  },
  {
    name: "Road Tax",
    value: 856,
    percent: "13.7%",
    color: "#06b6d4",
  },
  {
    name: "Permits",
    value: 720,
    percent: "11.5%",
    color: "#ef4444",
  },
];

const TOTAL = 6248;

const DocumentsByType = () => {
  return (
    <Overview
      title="Documents By Type"
      data={data}
      total={TOTAL}
      width="max-w-lg"
      height="h-[360px]"
    />
  );
};

export default DocumentsByType;