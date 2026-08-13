// ClaimAmountOverview.jsx

import Overview from "../components/Overview";

const data = [
  {
    name: "Approved Claims",
    value: "₹1,45,000",
    percent: "63.0%",
    color: "#22c55e",
  },
  {
    name: "Pending Claims",
    value: "₹62,000",
    percent: "27.0%",
    color: "#f59e0b",
  },
  {
    name: "Rejected Claims",
    value: "₹23,000",
    percent: "10.0%",
    color: "#ef4444",
  },
];

const TOTAL = "₹2,30,000";

const ClaimAmountOverview = () => {
  return (
    <Overview
      title="Claim Amount Overview"
      data={data}
      total={TOTAL}
      width="max-w-lg"
      height="h-[360px]"
    />
  );
};

export default ClaimAmountOverview;