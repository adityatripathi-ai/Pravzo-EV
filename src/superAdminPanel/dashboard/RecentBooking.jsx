// RecentBookings.jsx

export default function RecentBookings() {
  const bookings = [
    {
      id: "BK-2025-001823",
      user: "Rohit Singh",
      vehicle: "Pravzo X1",
      pickup: "MG Road",
      drop: "Koramangala",
      date: "18 May 2025",
      status: "Completed",
      amount: "₹120",
    },
    {
      id: "BK-2025-001822",
      user: "Anita Sharma",
      vehicle: "Pravzo X1",
      pickup: "Indiranagar",
      drop: "Whitefield",
      date: "18 May 2025",
      status: "Ongoing",
      amount: "₹150",
    },
    {
      id: "BK-2025-001821",
      user: "Vikram Patel",
      vehicle: "Pravzo X1",
      pickup: "HSR Layout",
      drop: "Electronic City",
      date: "18 May 2025",
      status: "Confirmed",
      amount: "₹110",
    },
    {
      id: "BK-2025-001821",
      user: "Vikram Patel",
      vehicle: "Pravzo X1",
      pickup: "HSR Layout",
      drop: "Electronic City",
      date: "18 May 2025",
      status: "Confirmed",
      amount: "₹110",
    },
  ];

  return (
    <div className=" border border-[#13304D] rounded-xl p-4 h-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-white font-semibold">
          Recent Bookings
        </h2>

        <button className="text-green-400 text-sm">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead>
            <tr className="border-b border-[#13304D] text-gray-500 text-xs">
              <th className="text-left py-3">Booking ID</th>
              <th className="text-left py-3">User</th>
              <th className="text-left py-3">Vehicle</th>
              <th className="text-left py-3">Pickup</th>
              <th className="text-left py-3">Drop</th>
              <th className="text-left py-3">Date</th>
              <th className="text-left py-3">Status</th>
              <th className="text-left py-3">Amount</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => (
              <tr
                key={booking.id}
                className="border-b border-[#13304D] text-sm"
              >
                <td className="py-4 text-white">{booking.id}</td>
                <td className="text-gray-300">{booking.user}</td>
                <td className="text-gray-300">{booking.vehicle}</td>
                <td className="text-gray-300">{booking.pickup}</td>
                <td className="text-gray-300">{booking.drop}</td>
                <td className="text-gray-300">{booking.date}</td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      booking.status === "Completed"
                        ? "bg-green-500/20 text-green-400"
                        : booking.status === "Ongoing"
                        ? "bg-blue-500/20 text-blue-400"
                        : "bg-yellow-500/20 text-yellow-400"
                    }`}
                  >
                    {booking.status}
                  </span>
                </td>

                <td className="text-white">{booking.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}