import Overview from "../components/Overview";

const data = [
  {
    name: "Paid",
    value: 625340,
    percent: "50.2%",
    color: "#22c55e",
  },
  {
    name: "Pending",
    value: 345670,
    percent: "27.7%",
    color: "#2563eb",
  },
  {
    name: "Partial",
    value: 125430,
    percent: "10.1%",
    color: "#a855f7",
  },
  {
    name: "Overdue",
    value: 45680,
    percent: "3.7%",
    color: "#f59e0b",
  }
];

const TOTAL = 1245680;

export default function InvoicesByStatus() {
  return (
    <Overview
      data={data}
      title="Invoices By Status"
      total={TOTAL}
    />
  );
}