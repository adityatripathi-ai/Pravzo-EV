import React from "react";
import ExpirySummary from "../components/ExpirySummary";

const summaryData = [
  {
    label: "Expiring in 0 - 7 days",
    value: "278",
  },
  {
    label: "Expiring in 8 - 30 days",
    value: "587",
  },
  {
    label: "Expiring in 31 - 90 days",
    value: "642",
  },
  {
    label: "Expiring in > 90 days",
    value: "4,250",
  },
  {
    label: "Expired Documents",
    value: "491",
  },
];

const DocumentExpirySummary = () => {
  return (
   <ExpirySummary summaryData={summaryData}/>
  );
};

export default DocumentExpirySummary;