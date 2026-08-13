import React from "react";
import { MoreVertical } from "lucide-react";

const vehicleData = [
  {
    vehicleId: "EV-2024-00125",
    vehicleName: "Bajaj Chetak 3201",
    type: "E-Bike",
    branch: "Bangalore",
    status: "Active",
    battery: "85%",
    location: "Koramangala",
    updated: "2 mins ago",
  },
  {
    vehicleId: "EV-2024-00124",
    vehicleName: "Ather 450X 2108",
    type: "E-Bike",
    branch: "Mumbai",
    status: "Active",
    battery: "67%",
    location: "Andheri West",
    updated: "5 mins ago",
  },
  {
    vehicleId: "EV-2024-00123",
    vehicleName: "TVS iQube S 1174",
    type: "E-Bike",
    branch: "Delhi",
    status: "In Maintenance",
    battery: "--",
    location: "Connaught Place",
    updated: "15 mins ago",
  },
  {
    vehicleId: "EV-2024-00122",
    vehicleName: "Ola S1 Pro 4582",
    type: "E-Bike",
    branch: "Hyderabad",
    status: "Low Battery",
    battery: "18%",
    location: "Banjara Hills",
    updated: "10 mins ago",
  },
  {
    vehicleId: "EV-2024-00121",
    vehicleName: "Bajaj Chetak 2903",
    type: "E-Bike",
    branch: "Chennai",
    status: "Out of Service",
    battery: "--",
    location: "T. Nagar",
    updated: "25 mins ago",
  },
  {
    vehicleId: "EV-2024-00121",
    vehicleName: "Bajaj Chetak 2903",
    type: "E-Bike",
    branch: "Chennai",
    status: "Out of Service",
    battery: "--",
    location: "T. Nagar",
    updated: "25 mins ago",
  },
  {
    vehicleId: "EV-2024-00121",
    vehicleName: "Bajaj Chetak 2903",
    type: "E-Bike",
    branch: "Chennai",
    status: "Out of Service",
    battery: "--",
    location: "T. Nagar",
    updated: "25 mins ago",
  },
  {
    vehicleId: "EV-2024-00121",
    vehicleName: "Bajaj Chetak 2903",
    type: "E-Bike",
    branch: "Chennai",
    status: "Out of Service",
    battery: "--",
    location: "T. Nagar",
    updated: "25 mins ago",
  },
  {
    vehicleId: "EV-2024-00121",
    vehicleName: "Bajaj Chetak 2903",
    type: "E-Bike",
    branch: "Chennai",
    status: "Out of Service",
    battery: "--",
    location: "T. Nagar",
    updated: "25 mins ago",
  },
  {
    vehicleId: "EV-2024-00121",
    vehicleName: "Bajaj Chetak 2903",
    type: "E-Bike",
    branch: "Chennai",
    status: "Out of Service",
    battery: "--",
    location: "T. Nagar",
    updated: "25 mins ago",
  },
  {
    vehicleId: "EV-2024-00121",
    vehicleName: "Bajaj Chetak 2903",
    type: "E-Bike",
    branch: "Chennai",
    status: "Out of Service",
    battery: "--",
    location: "T. Nagar",
    updated: "25 mins ago",
  },
  
  
 
];

const statusStyles = {
  Active: "bg-green-500/20 text-green-400",
  "In Maintenance": "bg-purple-500/20 text-purple-400",
  "Low Battery": "bg-orange-500/20 text-orange-400",
  "Out of Service": "bg-cyan-500/20 text-cyan-400",
};

const RecentVehicleActivity = () => {
  return (
    <div className="border border-slate-800 rounded-2xl p-5 h-[600px] flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-white text-lg font-semibold">
          Recent Vehicle Activity
        </h2>

        <button className="text-blue-400 text-sm hover:text-blue-300">
          View All
        </button>
      </div>

      <div className="overflow-auto flex-1 hide-scroll">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-800">
              <th className="text-left text-slate-400 py-3">VEHICLE ID</th>
              <th className="text-left text-slate-400 py-3">VEHICLE NAME</th>
              <th className="text-left text-slate-400 py-3">TYPE</th>
              <th className="text-left text-slate-400 py-3">BRANCH</th>
              <th className="text-left text-slate-400 py-3">STATUS</th>
              <th className="text-left text-slate-400 py-3">BATTERY</th>
              <th className="text-left text-slate-400 py-3">LOCATION</th>
              <th className="text-left text-slate-400 py-3">
                LAST UPDATED
              </th>
              <th className="text-right text-slate-400 py-3">ACTION</th>
            </tr>
          </thead>

          <tbody>
            {vehicleData.map((vehicle) => (
              <tr
                key={vehicle.vehicleId}
                className="border-b border-slate-900 hover:bg-slate-900/30"
              >
                <td className="py-4 text-white">{vehicle.vehicleId}</td>
                <td className="py-4 text-white">{vehicle.vehicleName}</td>
                <td className="py-4 text-slate-300">{vehicle.type}</td>
                <td className="py-4 text-slate-300">{vehicle.branch}</td>

                <td className="py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[vehicle.status]}`}
                  >
                    {vehicle.status}
                  </span>
                </td>

                <td className="py-4 text-slate-300">{vehicle.battery}</td>
                <td className="py-4 text-slate-300">{vehicle.location}</td>
                <td className="py-4 text-slate-300">{vehicle.updated}</td>

                <td className="py-4 text-right">
                  <button className="text-slate-400 hover:text-white">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-5 text-sm">
        <p className="text-slate-400">
          Showing 1 to 5 of 1,256 records
        </p>

        <div className="flex items-center gap-2">
          <button className="w-8 h-8 rounded-lg bg-blue-600 text-white">
            1
          </button>
          <button className="w-8 h-8 rounded-lg border border-slate-700 text-slate-300">
            2
          </button>
          <button className="w-8 h-8 rounded-lg border border-slate-700 text-slate-300">
            3
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecentVehicleActivity;