import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import Overview from "../components/Overview";

const data = [
  { name: "Completed",  value: 6245, percent: "49.7%", color: "#6366f1" },
  { name: "Ongoing",  value: 3245, percent: "25.9%", color: "#a855f7" },
  { name: "Cancelled", value: 2548, percent: "20.3%", color: "#14b8a6" },
  
];

const TOTAL = 12458;

export default function BookingStatusOverview() {
  return (
    <>
    <Overview data={data} title={"Booking Overview"}/>
    </>
  );
}