import React from "react";
import ExpirySummary from "../components/ExpirySummary";

const summaryData = [
  {
    label: "Expiring in 0 - 7 days",
    value: "12",
  },
  {
    label: "Expiring in 8 - 30 days",
    value: "75",
  },
  {
    label: "Expiring in 31 - 90 days",
    value: "112",
  },
  {
    label: "Expiring in > 90 days",
    value: "943",
  },
  {
    label: "Expired Policies",
    value: "30",
  },
];

const PolicyExpirySummary = () => {
  return (
    <ExpirySummary summaryData={summaryData} />
  );
};

export default PolicyExpirySummary;