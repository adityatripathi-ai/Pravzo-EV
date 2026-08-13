import Overview from "../components/Overview";

const data = [
  {
    name: "Informational",
    value: 85944,
    percent: "68.5%",
    color: "#2563eb",
  },
  {
    name: "Success",
    value: 28103,
    percent: "22.4%",
    color: "#10b981",
  },
  {
    name: "Warning",
    value: 8543,
    percent: "6.8%",
    color: "#f59e0b",
  },
  {
    name: "Error",
    value: 2840,
    percent: "2.3%",
    color: "#ef4444",
  },
];

const TOTAL = 125430;

export default function LogsBySeverity() {
  return (
    <Overview
      data={data}
      title="Logs by Severity"
      total={TOTAL}
    />
  );
}