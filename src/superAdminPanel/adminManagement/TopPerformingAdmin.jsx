import React from 'react'
import TopPerforming from '../components/TopPerforming'
const branches = [
  {
    rank: 1,
    name: "Rajesh Kumar",
    revenue: "98%",
    progress: 98,
  },
  {
    rank: 2,
    name: "Priya Sharma",
    revenue: "94%",
    progress: 94,
  },
  {
    rank: 3,
    name: "Amit Verma",
    revenue: "91%",
    progress: 91,
  },
  {
    rank: 4,
    name: "Neha Gupta",
    revenue: "89%",
    progress: 89,
  },
  {
    rank: 5,
    name: "Vikram Singh",
    revenue: "86%",
    progress: 86,
  },
];

const TopPerformingAdmin = () => {
  return (
    <>
      <TopPerforming branches={branches} title="Top Performing Admin"/>
    </>
  )
}

export default TopPerformingAdmin
