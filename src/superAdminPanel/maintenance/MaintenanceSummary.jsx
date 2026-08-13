import React from "react";
import ExpirySummary from "../components/ExpirySummary";

const summaryData = [
  { label: "Total Maintenance", value: "632" },
  { label: "Completed", value: "298" },
  { label: "In Progress", value: "86" },
  { label: "Scheduled", value: "208" },
  { label: "Overdue", value: "42" },
  { label: "Cancelled", value: "16" },
];

const MaintenanceSummary = () => {
  return (
    <ExpirySummary summaryData={summaryData} />
  );
};

export default MaintenanceSummary;