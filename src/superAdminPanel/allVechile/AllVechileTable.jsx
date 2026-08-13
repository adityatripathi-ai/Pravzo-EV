import Table from "../components/Table";

const vehicleColumns = [
  { key: "id",          label: "Vehicle ID" },
  { key: "name",        label: "Vehicle Name" },
  { key: "regNo",       label: "Registration No." },
  { key: "type",        label: "Type" },
  { key: "branch",      label: "Branch" },
  { key: "battery",     label: "Battery",     type: "batteryLevel" },
  { key: "status",      label: "Status",      type: "vehicleStatus" },
  { key: "lastUpdated", label: "Last Updated" },
  { key: "actions",     label: "Action",      type: "vehicleActions" },
];

const vehicleFilters = [
  {
    key: "branch",
    label: "Branch",
    options: ["All Branches", "Bangalore", "Mumbai", "Delhi", "Hyderabad", "Chennai"],
  },
  {
    key: "status",
    label: "Status",
    options: ["All Status", "Active", "In Maintenance", "Low Battery", "Out of Service"],
  },
  {
    key: "type",
    label: "Vehicle Type",
    options: ["All Vehicle Types", "E-Bike", "E-Scooter"],
  },
  {
    key: "batteryRange",
    label: "Battery Status",
    options: ["All Battery Status", "0-20%", "20-40%", "40-60%", "60-80%", "80-100%"],
  },
];

const vehicleData = [
  {
    id: "EV-2024-00125",
    name: "Bajaj Chetak 3201",
    regNo: "KA01K 1234",
    type: "E-Bike",
    branch: "Bangalore",
    battery: 85,
    status: "Active",
    lastUpdated: "2 mins ago",
    batteryRange: "80-100%",
  },
  {
    id: "EV-2024-00124",
    name: "Ather 450X 2108",
    regNo: "MH02L 5678",
    type: "E-Bike",
    branch: "Mumbai",
    battery: 67,
    status: "Active",
    lastUpdated: "5 mins ago",
    batteryRange: "60-80%",
  },
  {
    id: "EV-2024-00123",
    name: "TVS iQube S 1174",
    regNo: "DL03M 9101",
    type: "E-Bike",
    branch: "Delhi",
    battery: null,
    status: "In Maintenance",
    lastUpdated: "15 mins ago",
    batteryRange: "0-20%",
  },
  {
    id: "EV-2024-00122",
    name: "Ola S1 Pro 4582",
    regNo: "TS04N 2345",
    type: "E-Bike",
    branch: "Hyderabad",
    battery: 18,
    status: "Low Battery",
    lastUpdated: "10 mins ago",
    batteryRange: "0-20%",
  },
  {
    id: "EV-2024-00121",
    name: "Bajaj Chetak 2903",
    regNo: "TN05P 6789",
    type: "E-Bike",
    branch: "Chennai",
    battery: null,
    status: "Out of Service",
    lastUpdated: "25 mins ago",
    batteryRange: "0-20%",
  },
  {
    id: "EV-2024-00120",
    name: "Ather 450S 3098",
    regNo: "KA03Q 1112",
    type: "E-Bike",
    branch: "Bangalore",
    battery: 92,
    status: "Active",
    lastUpdated: "3 mins ago",
    batteryRange: "80-100%",
  },
  {
    id: "EV-2024-00119",
    name: "Ola S1 Air 5012",
    regNo: "MH01R 3141",
    type: "E-Bike",
    branch: "Mumbai",
    battery: 54,
    status: "Active",
    lastUpdated: "7 mins ago",
    batteryRange: "40-60%",
  },
  {
    id: "EV-2024-00118",
    name: "TVS iQube ST 1456",
    regNo: "DL02S 5161",
    type: "E-Bike",
    branch: "Delhi",
    battery: null,
    status: "In Maintenance",
    lastUpdated: "20 mins ago",
    batteryRange: "0-20%",
  },
  {
    id: "EV-2024-00117",
    name: "Bajaj Chetak 3502",
    regNo: "TS07T 7181",
    type: "E-Bike",
    branch: "Hyderabad",
    battery: 76,
    status: "Active",
    lastUpdated: "9 mins ago",
    batteryRange: "60-80%",
  },
 
];

export default function AllVehicleTable() {
  return (
    <Table
      data={vehicleData}
      columns={vehicleColumns}
      filters={vehicleFilters}
      searchKeys={["id", "name", "regNo", "branch"]}
      totalCount={1256}
    />
  );
}