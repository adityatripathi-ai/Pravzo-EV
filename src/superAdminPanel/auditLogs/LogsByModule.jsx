import React from "react";
import TopPerforming from "../components/TopPerforming";

const modules = [
  {
    rank: 1,
    name: "Authentication",
    revenue: "19.6%",
    progress: 20,
  },
  {
    rank: 2,
    name: "User Management",
    revenue: "17.6%",
    progress: 18,
  },
  {
    rank: 3,
    name: "Booking Management",
    revenue: "15.0%",
    progress: 15,
  },
  {
    rank: 4,
    name: "Payments & Finance",
    revenue: "13.2%",
    progress: 13,
  },
  {
    rank: 5,
    name: "Fleet Management",
    revenue: "9.9%",
    progress: 10,
  },
  {
    rank: 6,
    name: "Others",
    revenue: "24.7%",
    progress: 25,
  },
];

const LogsByModule = () => {
  return (
    <TopPerforming
      branches={modules}
      title="Logs by Module"
    />
  );
};

export default LogsByModule;