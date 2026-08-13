// ClaimsOverview.jsx

import Overview from "../components/Overview";

const data = [
  {
    name: "Approved",
    value: 14,
    percent: "58.3%",
    color: "#22c55e",
  },
  {
    name: "Pending",
    value: 6,
    percent: "25.0%",
    color: "#f59e0b",
  },
  {
    name: "Rejected",
    value: 4,
    percent: "16.7%",
    color: "#ef4444",
  },
];

const TOTAL = 24;

export default function ClaimsOverview() {
  return (
    <Overview
      data={data}
      title="Claims Overview"
      total={TOTAL}
      width="max-w-lg"
      height="h-[360px]"
    />
  );
}