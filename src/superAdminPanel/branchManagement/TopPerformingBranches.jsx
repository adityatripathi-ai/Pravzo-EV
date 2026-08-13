import TopPerforming from "../components/TopPerforming";

const branches = [
  {
    rank: 1,
    name: "Lucknow Main Branch",
    revenue: "₹ 12,45,300",
    progress: 100,
  },
  {
    rank: 2,
    name: "Delhi Central Branch",
    revenue: "₹ 9,85,750",
    progress: 80,
  },
  {
    rank: 3,
    name: "Noida Sector 62",
    revenue: "₹ 6,75,420",
    progress: 60,
  },
  {
    rank: 4,
    name: "Kanpur Branch",
    revenue: "₹ 4,85,600",
    progress: 45,
  },
  {
    rank: 5,
    name: "Jaipur Branch",
    revenue: "₹ 3,25,800",
    progress: 35,
  },
];

const TopPerformingBranches = () =>{
  return(
    <>
    <TopPerforming branches={branches} title="Top Performing Branches"/>
    </>
  )
}

export default TopPerformingBranches;