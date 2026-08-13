import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Overview from "../components/Overview";

const data = [
  {
    name: "Valid",
    value: 4892,
    percent: "78.3%",
    color: "#22c55e",
  },
  {
    name: "Expiring Soon",
    value: 865,
    percent: "13.8%",
    color: "#f97316",
  },
  {
    name: "Expired",
    value: 491,
    percent: "7.9%",
    color: "#ef4444",
  },
];

const TOTAL = 6248;



export default function PolicyStatusDistribution() {
  return (
    <Overview
      data={data}
      title="Policy Status Distribution"
      total={TOTAL}
    />
  );
}