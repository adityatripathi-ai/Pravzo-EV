import React from "react";
import { Plus, RotateCcw, SlidersHorizontal, Calendar } from "lucide-react";
import Table from "../components/Table";

const maintenanceData = [
  { id: "MS-2024-00125", vehicleId: "EV-2024-00125", name: "Bajaj Chetak 3201", serviceType: "General Service", scheduleDate: "01 Jun 2024", status: "In Progress", priority: "High", mechanic: "Ramesh Kumar", cost: "₹850.00", lastUpdated: "31 May 2024 10:30 AM" },
  { id: "MS-2024-00124", vehicleId: "EV-2024-00124", name: "Ather 450X 2108", serviceType: "Battery Check", scheduleDate: "02 Jun 2024", status: "Scheduled", priority: "Medium", mechanic: "Suresh Yadav", cost: "₹1,250.00", lastUpdated: "31 May 2024 10:15 AM" },
  { id: "MS-2024-00123", vehicleId: "EV-2024-00123", name: "TVS iQube S 1174", serviceType: "Tyre Replacement", scheduleDate: "30 May 2024", status: "Completed", priority: "Medium", mechanic: "Vikram Singh", cost: "₹650.00", lastUpdated: "31 May 2024 09:58 AM" },
  { id: "MS-2024-00122", vehicleId: "EV-2024-00122", name: "Ola S1 Pro 4582", serviceType: "Brake Inspection", scheduleDate: "29 May 2024", status: "Completed", priority: "High", mechanic: "Anil Mehta", cost: "₹900.00", lastUpdated: "31 May 2024 09:45 AM" },
  { id: "MS-2024-00121", vehicleId: "EV-2024-00121", name: "Bajaj Chetak 2903", serviceType: "General Service", scheduleDate: "02 Jun 2024", status: "Scheduled", priority: "Low", mechanic: "Ramesh Kumar", cost: "₹800.00", lastUpdated: "31 May 2024 09:30 AM" },
  { id: "MS-2024-00120", vehicleId: "EV-2024-00120", name: "Ather 450S 3098", serviceType: "Motor Check", scheduleDate: "03 Jun 2024", status: "Scheduled", priority: "High", mechanic: "Suresh Yadav", cost: "₹1,800.00", lastUpdated: "31 May 2024 09:20 AM" },
  { id: "MS-2024-00119", vehicleId: "EV-2024-00119", name: "Ola S1 Air 5012", serviceType: "General Service", scheduleDate: "28 May 2024", status: "Overdue", priority: "High", mechanic: "Vikram Singh", cost: "₹850.00", lastUpdated: "31 May 2024 09:10 AM" },
  { id: "MS-2024-00118", vehicleId: "EV-2024-00118", name: "TVS iQube ST 1456", serviceType: "Battery Check", scheduleDate: "28 May 2024", status: "Overdue", priority: "Medium", mechanic: "Anil Mehta", cost: "₹1,250.00", lastUpdated: "31 May 2024 09:00 AM" },
];

const columns = [
  {
    key: "id",
    label: "Maintenance ID",
    type: "docId",
  },
  {
    key: "vehicleId",
    label: "Vehicle ID",
    type: "vehicleId",
  },
  {
    key: "name",
    label: "Vehicle Name",
    type: "default",
  },
  {
    key: "serviceType",
    label: "Service Type",
    type: "default",
  },
  {
    key: "scheduleDate",
    label: "Schedule Date",
    type: "default",
  },
  {
    key: "status",
    label: "Status",
    type: "maintenanceStatus",
  },
  {
    key: "priority",
    label: "Priority",
    type: "maintenancePriority",
  },
  {
    key: "mechanic",
    label: "Mechanic",
    type: "default",
  },
  {
    key: "cost",
    label: "Cost",
    type: "maintenanceCost",
  },
  {
    key: "lastUpdated",
    label: "Last Updated",
    type: "default",
  },
  {
    key: "actions",
    label: "Action",
    type: "payoutActions",
  },
];

const filters = [
  {
    key: "branch",
    label: "Branch",
    options: ["All Branches", "Bangalore", "Mumbai", "Delhi", "Hyderabad", "Chennai"],
  },
  {
    key: "status",
    label: "Status",
    options: ["All Status", "Scheduled", "In Progress", "Completed", "Overdue", "Cancelled"],
  },
  {
    key: "serviceType",
    label: "Maintenance Type",
    options: ["All Maintenance Types", "General Service", "Battery Check", "Tyre Replacement", "Brake Inspection", "Motor Check"],
  },
  {
    key: "priority",
    label: "Priority",
    options: ["All Priority", "High", "Medium", "Low"],
  },
];

const MaintenanceTable = () => {
  return (
    <div className="rounded-xl p-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 px-2">
        <div>
          <h2 className="text-white text-lg font-semibold">Maintenance Records</h2>
         
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-400 text-white rounded-lg text-sm font-semibold transition-colors shrink-0">
          <Plus size={15} />
          Add Maintenance
        </button>
      </div>

      <Table
        data={maintenanceData}
        columns={columns}
        filters={filters}
        searchKeys={["id", "vehicleId", "name", "serviceType", "mechanic"]}
        totalCount={632}
      />
    </div>
  );
};

export default MaintenanceTable;