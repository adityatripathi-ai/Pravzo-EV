import TopPerforming from "../components/TopPerforming";

const bookingTypes = [
  {
    rank: 1,
    name: "Rental",
    revenue: "₹ 28,45,300",
    progress: 100,
  },
  {
    rank: 2,
    name: "Hourly",
    revenue: "₹ 12,15,200",
    progress: 70,
  },
  {
    rank: 3,
    name: "Daily",
    revenue: "₹ 8,14,800",
    progress: 50,
  },
];

const TopBookingTypes = () => {
  return (
    <>
      <TopPerforming
        branches={bookingTypes}
        title="Top Booking Types"
      />
    </>
  );
};

export default TopBookingTypes;