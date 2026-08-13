import React from "react";
import TopPerforming from "../components/TopPerforming";

const payoutStatus = [
  {
    rank: 1,
    name: "Completed",
    amount: "₹16,85,450",
    revenue: "91.4%",
    progress: 91,
  },
  {
    rank: 2,
    name: "Processing",
    amount: "₹1,24,350",
    revenue: "6.7%",
    progress: 7,
  },
  {
    rank: 3,
    name: "Pending",
    amount: "₹32,500",
    revenue: "1.8%",
    progress: 2,
  },
  {
    rank: 4,
    name: "Failed",
    amount: "₹12,000",
    revenue: "0.6%",
    progress: 1,
  },
];

const PayoutStatusOverview = () => {
  return (
    <TopPerforming
      branches={payoutStatus}
      title="Payout By Status"
    />
  );
};

export default PayoutStatusOverview;