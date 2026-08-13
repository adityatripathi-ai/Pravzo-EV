// InsuranceTypeDistribution.jsx

import Overview from "../components/Overview";

const data = [
  {
    name: "Comprehensive",
    value: 812,
    percent: "71.1%",
    color: "#22c55e",
  },
  {
    name: "Third Party",
    value: 275,
    percent: "24.1%",
    color: "#3b82f6",
  },
  {
    name: "Own Damage",
    value: 55,
    percent: "4.8%",
    color: "#a855f7",
  },
];

const TOTAL = 1142;

const InsuranceTypeDistribution = () => {
  return (
    <Overview
      title="Insurance Type Distribution"
      data={data}
      total={TOTAL}
      width="max-w-lg"
      height="h-[360px]"
    />
  );
};

export default InsuranceTypeDistribution;