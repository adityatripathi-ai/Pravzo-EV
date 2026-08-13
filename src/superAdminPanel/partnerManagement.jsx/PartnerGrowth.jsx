import React from "react";
import Growth from "../components/Growth";

const data = [
  { date: "1 May", users: 18000 },
  { date: "5 May", users: 26000 },
  { date: "8 May", users: 35000 },
  { date: "12 May", users: 27000 },
  { date: "15 May", users: 39000 },
  { date: "19 May", users: 36000 },
  { date: "22 May", users: 39000 },
  { date: "26 May", users: 37000 },
  { date: "29 May", users: 48000 },
  { date: "31 May", users: 48753 },
];

const PartnerGrowth = () => {
  return (
    <Growth
      data={data}
      title="Partner Performance"
    />
  );
};

export default PartnerGrowth;