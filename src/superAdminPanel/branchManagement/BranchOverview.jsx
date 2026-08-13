import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import Overview from "../components/Overview";

const data = [
  { name: "Active",  value: 6245, percent: "49.7%", color: "#6366f1" },
  { name: "Inactive",  value: 3245, percent: "25.9%", color: "#a855f7" },
  { name: "Upcoming", value: 2548, percent: "20.3%", color: "#14b8a6" },
  
];

const TOTAL = 12458;

export default function BranchOverview() {
  return (
    <>
    <Overview data={data} title={"Branch Overview"}/>
    </>
  );
}