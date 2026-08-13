import React from "react";
import { Plus } from "lucide-react";
import Table from "../components/Table";

const insuranceData = [
  {
    id: "INS-2024-00125",
    vehicleId: "EV-2024-00125",
    name: "Bajaj Chetak 3201",
    insurer: "ICICI Lombard",
    policyType: "Comprehensive",
    startDate: "01 Apr 2024",
    expiryDate: "31 Mar 2025",
    status: "Active",
    daysLeft: "306",
    premium: "₹8,450",
  },
  {
    id: "INS-2024-00124",
    vehicleId: "EV-2024-00124",
    name: "Ather 450X 2108",
    insurer: "HDFC ERGO",
    policyType: "Comprehensive",
    startDate: "15 May 2024",
    expiryDate: "14 May 2025",
    status: "Active",
    daysLeft: "319",
    premium: "₹9,120",
  },
  {
    id: "INS-2024-00123",
    vehicleId: "EV-2024-00123",
    name: "TVS iQube S 1174",
    insurer: "Bajaj Allianz",
    policyType: "Third Party",
    startDate: "20 Apr 2024",
    expiryDate: "19 Apr 2025",
    status: "Active",
    daysLeft: "294",
    premium: "₹2,350",
  },
  {
    id: "INS-2024-00122",
    vehicleId: "EV-2024-00122",
    name: "Ola S1 Pro 4582",
    insurer: "ICICI Lombard",
    policyType: "Comprehensive",
    startDate: "10 Mar 2024",
    expiryDate: "09 Mar 2025",
    status: "Expiring Soon",
    daysLeft: "22",
    premium: "₹7,890",
  },
  {
    id: "INS-2024-00121",
    vehicleId: "EV-2024-00121",
    name: "Bajaj Chetak 2903",
    insurer: "HDFC ERGO",
    policyType: "Comprehensive",
    startDate: "05 Jun 2024",
    expiryDate: "04 Jun 2025",
    status: "Active",
    daysLeft: "339",
    premium: "₹8,750",
  },
  {
    id: "INS-2024-00120",
    vehicleId: "EV-2024-00120",
    name: "Ather 450S 3098",
    insurer: "SBI General",
    policyType: "Third Party",
    startDate: "12 Feb 2024",
    expiryDate: "11 Feb 2025",
    status: "Expired",
    daysLeft: "-58",
    premium: "₹2,100",
  },
  {
    id: "INS-2024-00119",
    vehicleId: "EV-2024-00119",
    name: "Ola S1 Air 5012",
    insurer: "Bajaj Allianz",
    policyType: "Comprehensive",
    startDate: "18 May 2024",
    expiryDate: "17 May 2025",
    status: "Active",
    daysLeft: "322",
    premium: "₹8,230",
  },
  {
    id: "INS-2024-00118",
    vehicleId: "EV-2024-00118",
    name: "TVS iQube ST 1456",
    insurer: "ICICI Lombard",
    policyType: "Comprehensive",
    startDate: "25 Apr 2024",
    expiryDate: "24 Apr 2025",
    status: "Active",
    daysLeft: "299",
    premium: "₹8,910",
  },
];

const columns = [
  {
    key: "id",
    label: "Policy No.",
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
    key: "insurer",
    label: "Insurer",
    type: "default",
  },
  {
    key: "policyType",
    label: "Policy Type",
    type: "default",
  },
  {
    key: "startDate",
    label: "Start Date",
    type: "default",
  },
  {
    key: "expiryDate",
    label: "Expiry Date",
    type: "default",
  },
  {
    key: "status",
    label: "Status",
    type: "insuranceStatus", // Active, Expiring Soon, Expired
  },
  {
    key: "daysLeft",
    label: "Days Left",
    type: "insuranceDaysLeft",
  },
  {
    key: "premium",
    label: "Premium",
    type: "maintenanceCost",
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
    options: [
      "All Branches",
      "Bangalore",
      "Mumbai",
      "Delhi",
      "Hyderabad",
      "Chennai",
    ],
  },
  {
    key: "insurer",
    label: "Insurer",
    options: [
      "All Insurers",
      "ICICI Lombard",
      "HDFC ERGO",
      "Bajaj Allianz",
      "SBI General",
    ],
  },
  {
    key: "policyType",
    label: "Policy Type",
    options: [
      "All Policy Types",
      "Comprehensive",
      "Third Party",
      "Own Damage",
    ],
  },
  {
    key: "status",
    label: "Policy Status",
    options: [
      "All Policy Status",
      "Active",
      "Expiring Soon",
      "Expired",
    ],
  },
];

const InsuranceTable = () => {
  return (
    <div className="rounded-xl p-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 px-2">
        <div>
          <h2 className="text-white text-lg font-semibold">
            Insurance Policies
          </h2>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-400 text-white rounded-lg text-sm font-semibold transition-colors shrink-0">
          <Plus size={15} />
          Add Insurance
        </button>
      </div>

      <Table
        data={insuranceData}
        columns={columns}
        filters={filters}
        searchKeys={[
          "id",
          "vehicleId",
          "name",
          "insurer",
          "policyType",
        ]}
        totalCount={1142}
      />
    </div>
  );
};

export default InsuranceTable;