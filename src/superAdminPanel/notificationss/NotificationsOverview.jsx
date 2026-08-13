import Overview from "../components/Overview";

const data = [
  {
    name: "Announcements",
    value: 440,
    percent: "35.3%",
    color: "#8b5cf6",
  },
  {
    name: "System Alerts",
    value: 320,
    percent: "25.6%",
    color: "#f59e0b",
  },
  {
    name: "User Notifications",
    value: 252,
    percent: "20.2%",
    color: "#3b82f6",
  },
  {
    name: "Promotions",
    value: 160,
    percent: "12.8%",
    color: "#10b981",
  },
  {
    name: "Reminders",
    value: 76,
    percent: "6.1%",
    color: "#ef4444",
  },
];

const TOTAL = 1248;

export default function NotificationOverview() {
  return (
    <>
      <Overview
        data={data}
        title={"Notification Overview"}
      />
    </>
  );
}