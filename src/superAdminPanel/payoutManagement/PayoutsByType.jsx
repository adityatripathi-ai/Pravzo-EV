import Overview from "../components/Overview";

const data = [
  {
    name: "Partner Payouts",
    value: 845200,
    percent: "45.9%",
    color: "#2563eb",
  },
  {
    name: "Driver Payouts",
    value: 524800,
    percent: "28.5%",
    color: "#10b981",
  },
  {
    name: "Branch Settlements",
    value: 312500,
    percent: "17.0%",
    color: "#f59e0b",
  },
  {
    name: "Vendor Payments",
    value: 159800,
    percent: "8.6%",
    color: "#ef4444",
  },
];

const TOTAL = 1842300;

export default function PayoutsByType() {
  return (
    <Overview
      data={data}
      title="Payouts by Type"
      total={TOTAL}
    />
  );
}