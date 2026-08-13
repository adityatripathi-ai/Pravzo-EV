import React from "react";
import TopPerforming from "../components/TopPerforming";

const modules = [
  {
    rank: 1,
    name: "Transactions",
    amount: "₹14,25,600",
    revenue: "57.6%",
    progress: 58,
  },
  {
    rank: 2,
    name: "Subscriptions",
    amount: "₹5,40,300",
    revenue: "21.8%",
    progress: 22,
  },
  {
    rank: 3,
    name: "Payouts",
    amount: "₹3,85,400",
    revenue: "15.6%",
    progress: 16,
  },
  {
    rank: 4,
    name: "Others",
    amount: "₹1,24,380",
    revenue: "5.0%",
    progress: 5,
  },
];

const RevenueByModule = () => {
  return (
    <TopPerforming
      branches={modules}
      title="Revenue by Module"
    />
  );
};

export default RevenueByModule;