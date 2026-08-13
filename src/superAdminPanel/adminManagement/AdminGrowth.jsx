import React from "react";
import Growth from "../components/Growth";

const data = [
  { date: "1 May", users: 20 },
  { date: "8 May", users: 34 },
  { date: "15 May", users: 28 },
  { date: "22 May", users: 40 },
  { date: "31 May", users: 48 },
];

const AdminGrowth = () => {
  return (
    <>
      <Growth data={data} title="Admin Performance" />
    </>
  );
};

export default AdminGrowth;