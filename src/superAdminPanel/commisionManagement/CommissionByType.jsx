import Overview from "../components/Overview";

const data = [
  {
    name: "Partner Commission",
    value: 625340,
    percent: "50.2%",
    color: "#22c55e",
  },
  {
    name: "Branch Commission",
    value: 345670,
    percent: "27.7%",
    color: "#2563eb",
  },
  {
    name: "Performance Bonus",
    value: 125430,
    percent: "10.1%",
    color: "#a855f7",
  },
  {
    name: "Incentives",
    value: 45680,
    percent: "3.7%",
    color: "#f59e0b",
  },
  {
    name: "Others",
    value: 3560,
    percent: "2.8%",
    color: "#94a3b8",
  },
];

const TOTAL = 1245680;

export default function CommissionByType() {
  return (
    <Overview
      data={data}
      title="Commission by Type"
      total={TOTAL}
    />
  );
}