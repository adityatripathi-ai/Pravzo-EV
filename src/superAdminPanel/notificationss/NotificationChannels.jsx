import React from "react";
import TopPerforming from "../components/TopPerforming";

const channels = [
  {
    rank: 1,
    name: "Push Notifications",
    revenue: "69.1%",
    progress: 69,
  },
  {
    rank: 2,
    name: "Email",
    revenue: "43.4%",
    progress: 43,
  },
  {
    rank: 3,
    name: "SMS",
    revenue: "26.0%",
    progress: 26,
  },
  {
    rank: 4,
    name: "In-App",
    revenue: "22.9%",
    progress: 23,
  },
];

const NotificationChannels = () => {
  return (
    <>
      <TopPerforming
        branches={channels}
        title="Notification Channels"
      />
    </>
  );
};

export default NotificationChannels;