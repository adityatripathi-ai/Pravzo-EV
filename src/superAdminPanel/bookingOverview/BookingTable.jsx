import Table from "../components/Table";

// ─── Booking Data ─────────────────────────────────────────────────────────────
const bookings = [
  {
    id: "BK12548", partnerId: "#B001",
    userName: "Aditya Tripathi", userPhone: "+91 9123456780",
    avatar: "AT", avatarBg: "bg-indigo-500",
    vehicle: "E-Bike Pro", vehicleNumber: "UP32 AB 1234",
    bookingType: "Rental", date: "31 May 2024", time: "10:30 AM",
    duration: "2h 45m", amount: "₹ 245", status: "Completed",
  },
  {
    id: "BK12547", partnerId: "#B002",
    userName: "Rahul Kumar", userPhone: "+91 9988776655",
    avatar: "RK", avatarBg: "bg-orange-500",
    vehicle: "E-Bike Lite", vehicleNumber: "UP32 CD 5678",
    bookingType: "Rental", date: "31 May 2024", time: "09:15 AM",
    duration: "1h 30m", amount: "₹ 150", status: "Ongoing",
  },
  {
    id: "BK12546", partnerId: "#B003",
    userName: "Priya Sharma", userPhone: "+91 8877665544",
    avatar: "PS", avatarBg: "bg-pink-500",
    vehicle: "E-Bike Pro", vehicleNumber: "UP32 EF 9012",
    bookingType: "Hourly", date: "31 May 2024", time: "08:40 AM",
    duration: "3h 10m", amount: "₹ 285", status: "Completed",
  },
  {
    id: "BK12545", partnerId: "#B004",
    userName: "Amit Verma", userPhone: "+91 7766554433",
    avatar: "AV", avatarBg: "bg-green-500",
    vehicle: "E-Bike Lite", vehicleNumber: "UP32 GH 3456",
    bookingType: "Rental", date: "30 May 2024", time: "06:20 PM",
    duration: "2h 00m", amount: "₹ 200", status: "Cancelled",
  },
  {
    id: "BK12544", partnerId: "#B005",
    userName: "Vikram Singh", userPhone: "+91 8655443322",
    avatar: "VS", avatarBg: "bg-teal-500",
    vehicle: "E-Bike Pro", vehicleNumber: "UP32 IJ 7890",
    bookingType: "Daily", date: "30 May 2024", time: "05:45 PM",
    duration: "24h 00m", amount: "₹ 620", status: "Completed",
  },
  {
    id: "BK12543", partnerId: "#B006",
    userName: "Neha Gupta", userPhone: "+91 5544332211",
    avatar: "NG", avatarBg: "bg-purple-500",
    vehicle: "E-Bike Lite", vehicleNumber: "UP32 KL 2345",
    bookingType: "Hourly", date: "30 May 2024", time: "04:30 PM",
    duration: "1h 20m", amount: "₹ 140", status: "Ongoing",
  },
  {
    id: "BK12542", partnerId: "#B007",
    userName: "Sandeep Yadav", userPhone: "+91 4433221100",
    avatar: "SY", avatarBg: "bg-yellow-500",
    vehicle: "E-Bike Pro", vehicleNumber: "UP32 MN 6789",
    bookingType: "Rental", date: "29 May 2024", time: "02:10 PM",
    duration: "2h 30m", amount: "₹ 230", status: "Cancelled",
  },
  {
    id: "BK12541", partnerId: "#B008",
    userName: "Mohit Agarwal", userPhone: "+91 3322110099",
    avatar: "MA", avatarBg: "bg-orange-400",
    vehicle: "E-Bike Lite", vehicleNumber: "UP32 OP 0123",
    bookingType: "Hourly", date: "29 May 2024", time: "01:00 PM",
    duration: "1h 45m", amount: "₹ 165", status: "Completed",
  },
];

// ─── Column config ────────────────────────────────────────────────────────────
const columns = [
  { key: "id",          label: "Booking ID",     type: "bookingId"        },
  { key: "userName",    label: "User / Partner",  type: "userPartner"     },
  { key: "vehicle",     label: "Vehicle",         type: "vehicle"         },
  { key: "bookingType", label: "Booking Type",    type: "bookingType"     },
  { key: "date",        label: "Date & Time",     type: "bookingDateTime" },
  { key: "duration",    label: "Duration",        type: "duration"        },
  { key: "amount",      label: "Amount",          type: "amount"          },
  { key: "status",      label: "Status",          type: "status"          },
  { key: "action",      label: "Action",          type: "actions"         },
];

// ─── Filter config ────────────────────────────────────────────────────────────
const filters = [
  {
    key: "status",
    label: "Status",
    options: ["All Status", "Completed", "Ongoing", "Cancelled"],
  },
  {
    key: "bookingType",
    label: "Booking Type",
    options: ["All Booking Types", "Rental", "Hourly", "Daily"],
  },
];

// ─── Component ────────────────────────────────────────────────────────────────
export default function BookingTable() {
  return (
    <Table
      data={bookings}
      columns={columns}
      filters={filters}
      searchKeys={["id", "userName", "vehicle", "vehicleNumber"]}
      totalCount={8745}
    />
  );
}