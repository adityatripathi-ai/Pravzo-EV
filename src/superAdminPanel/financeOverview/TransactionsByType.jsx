import Overview from "../components/Overview";

const data = [
  {
    name: "Ride Payments",
    value: 5025,
    percent: "40.1%",
    color: "#10b981",
  },
  {
    name: "Subscriptions",
    value: 2354,
    percent: "18.8%",
    color: "#2563eb",
  },
  {
    name: "Payouts",
    value: 2145,
    percent: "17.1%",
    color: "#7c3aed",
  },
  {
    name: "Refunds",
    value: 1256,
    percent: "10.0%",
    color: "#ef4444",
  },
  {
    name: "Penalties",
    value: 845,
    percent: "6.7%",
    color: "#f59e0b",
  },
  {
    name: "Others",
    value: 918,
    percent: "7.3%",
    color: "#9ca3af",
  },
];

const TOTAL = 12543;

export default function TransactionsByType() {
  return (
    <Overview
      data={data}
      title="Transactions by Type"
      total={TOTAL}
    />
  );
}