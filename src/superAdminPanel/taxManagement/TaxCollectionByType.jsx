import Overview from "../components/Overview";

const data = [
  {
    name: "CGST",
    value: 121308,
    percent: "25.0%",
    color: "#2563eb",
  },
  {
    name: "SGST",
    value: 121308,
    percent: "25.0%",
    color: "#a855f7",
  },
  {
    name: "IGST",
    value: 242614,
    percent: "50.0%",
    color: "#f59e0b",
  },
  {
    name: "TDS",
    value: 45670,
    percent: "9.4%",
    color: "#14b8a6",
  },
];

const TOTAL = 485230;

export default function TaxCollectionByType() {
  return (
    <Overview
      data={data}
      title="Tax Collection By Type"
      total={TOTAL}
    />
  );
}