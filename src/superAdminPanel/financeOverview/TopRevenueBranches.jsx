import TopPerforming from "../components/TopPerforming";

const branches = [
  {
    rank: 1,
    name: "MG Road, Bangalore",
    revenue: "₹4,25,600",
    progress: 100,
  },
  {
    rank: 2,
    name: "Koramangala, Bangalore",
    revenue: "₹3,85,400",
    progress: 91,
  },
  {
    rank: 3,
    name: "Indiranagar, Bangalore",
    revenue: "₹3,45,200",
    progress: 81,
  },
  {
    rank: 4,
    name: "Whitefield, Bangalore",
    revenue: "₹2,95,300",
    progress: 69,
  },
  {
    rank: 5,
    name: "HSR Layout, Bangalore",
    revenue: "₹2,75,600",
    progress: 65,
  },
];

const TopRevenueBranches = () => {
  return (
    <TopPerforming
      branches={branches}
      title="Top Revenue Branches"
    />
  );
};

export default TopRevenueBranches;