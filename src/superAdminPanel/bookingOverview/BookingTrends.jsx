import React from "react";
import Growth from "../components/Growth";

const data = [
  { date: "1 May", users: 6200 },
  { date: "8 May", users: 7100 },
  { date: "15 May", users: 6850 },
  { date: "22 May", users: 8200 },
  { date: "31 May", users: 8745 },
];

const BookingTrends = () => {
  return (
    <>
      <Growth
        data={data}
        title="Booking Trends"
      />
    </>
  );
};

export default BookingTrends;