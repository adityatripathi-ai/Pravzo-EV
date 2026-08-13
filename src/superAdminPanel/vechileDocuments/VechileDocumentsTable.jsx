import React, { useState } from "react";
import { Upload } from "lucide-react";
import Table from "../components/Table";

const documents = [
  { id: "DOC-2024-000125", vehicleId: "EV-2024-00125", name: "Bajaj Chetak 3201", docType: "Registration Certificate", docNo: "KA01K 1234", joined: "12 Apr 2024", expiryDate: "11 Apr 2029", status: "Valid", daysLeft: 1121, role: "Valid" },
  { id: "DOC-2024-000126", vehicleId: "EV-2024-00125", name: "Bajaj Chetak 3201", docType: "Insurance", docNo: "INS-2024-55678", joined: "10 Apr 2024", expiryDate: "09 Apr 2025", status: "Expiring Soon", daysLeft: 12 },
  { id: "DOC-2024-000127", vehicleId: "EV-2024-00125", name: "Bajaj Chetak 3201", docType: "Pollution Certificate", docNo: "PC-2024-88765", joined: "15 Apr 2024", expiryDate: "14 Apr 2025", status: "Expiring Soon", daysLeft: 17 },
  { id: "DOC-2024-000128", vehicleId: "EV-2024-02108", name: "Ather 450X 2108", docType: "Registration Certificate", docNo: "MH02L 5678", joined: "18 Mar 2024", expiryDate: "17 Mar 2029", status: "Valid", daysLeft: 1096 },
  { id: "DOC-2024-000129", vehicleId: "EV-2024-00124", name: "Ather 450X 2108", docType: "Insurance", docNo: "INS-2024-99876", joined: "18 Mar 2024", expiryDate: "17 Mar 2025", status: "Valid", daysLeft: 50 },
  { id: "DOC-2024-000130", vehicleId: "EV-2024-00123", name: "TVS iQube S 1174", docType: "Registration Certificate", docNo: "DL03M 9101", joined: "22 Feb 2024", expiryDate: "21 Feb 2029", status: "Valid", daysLeft: 1041 },
  { id: "DOC-2024-000131", vehicleId: "EV-2024-00123", name: "TVS iQube S 1174", docType: "Insurance", docNo: "INS-2024-66771", joined: "22 Feb 2024", expiryDate: "21 Feb 2025", status: "Expired", daysLeft: -21 },
  { id: "DOC-2024-000132", vehicleId: "EV-2024-00122", name: "Ola S1 Pro 4582", docType: "Pollution Certificate", docNo: "PC-2024-33445", joined: "20 Mar 2024", expiryDate: "19 Mar 2025", status: "Expiring Soon", daysLeft: 52 },
  { id: "DOC-2024-000133", vehicleId: "EV-2024-00122", name: "Ola S1 Pro 4582", docType: "Fitness Certificate", docNo: "FC-2024-55621", joined: "20 Mar 2024", expiryDate: "19 Mar 2025", status: "Expiring Soon", daysLeft: 52 },
  { id: "DOC-2024-000134", vehicleId: "EV-2024-00121", name: "Bajaj Chetak 2903", docType: "Registration Certificate", docNo: "TN05P 6789", joined: "05 Jan 2024", expiryDate: "04 Jan 2029", status: "Valid", daysLeft: 1000 },
];

const columns = [
  {
    key: "id",
    label: "Document ID",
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
    key: "docType",
    label: "Document Type",
    type: "default",
  },
  {
    key: "docNo",
    label: "Document No.",
    type: "docNo",
  },
  {
    key: "joined",
    label: "Issue Date",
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
    type: "docStatus",
  },
  {
    key: "daysLeft",
    label: "Days Left",
    type: "daysLeft",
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
    key: "docType",
    label: "Document Type",
    options: ["All Document Types", "Registration Certificate", "Insurance", "Pollution Certificate", "Fitness Certificate"],
  },
  {
    key: "status",
    label: "Status",
    options: ["All Status", "Valid", "Expiring Soon", "Expired"],
  },
];

// Table.jsx ke RenderCell mein naye types add karne honge
// Ya Table.jsx ko extend karo — neeche dono options hain

const VehicleDocumentsTable = () => {
  return (
    <div className=" rounded-xl p-4">
      {/* Header */}
      {/* <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 px-2">
        <div>
          <h2 className="text-white text-lg font-semibold">All Vehicle Documents</h2>
          <p className="text-gray-400 text-sm">Manage and track all vehicle documents</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-400 text-white rounded-lg text-sm font-semibold transition-colors shrink-0">
          <Upload size={15} />
          Upload Document
        </button>
      </div> */}

      <Table
        data={documents}
        columns={columns}
        filters={filters}
        searchKeys={["name", "id", "vehicleId", "docType", "docNo"]}
        totalCount={6248}
      />
    </div>
  );
};

export default VehicleDocumentsTable;