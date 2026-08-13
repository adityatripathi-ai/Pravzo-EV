import React from "react";
import {
  FileText,
  ShieldCheck,
  FileBadge,
  Receipt,
  MoreVertical,
} from "lucide-react";

const documents = [
  {
    vehicleId: "EV-2024-00125",
    document: "Insurance",
    uploadedBy: "Rahul Sharma",
    branch: "Bangalore",
    status: "Verified",
    uploadedAt: "10 mins ago",
    icon: ShieldCheck,
  },
  {
    vehicleId: "EV-2024-00124",
    document: "Registration Certificate",
    uploadedBy: "Priya Verma",
    branch: "Mumbai",
    status: "Pending",
    uploadedAt: "25 mins ago",
    icon: FileText,
  },
  {
    vehicleId: "EV-2024-00123",
    document: "Fitness Certificate",
    uploadedBy: "Amit Kumar",
    branch: "Delhi",
    status: "Verified",
    uploadedAt: "40 mins ago",
    icon: FileBadge,
  },
  {
    vehicleId: "EV-2024-00122",
    document: "Road Tax Receipt",
    uploadedBy: "Sneha Gupta",
    branch: "Hyderabad",
    status: "Rejected",
    uploadedAt: "1 hour ago",
    icon: Receipt,
  },
  {
    vehicleId: "EV-2024-00121",
    document: "Pollution Certificate",
    uploadedBy: "Vikas Singh",
    branch: "Chennai",
    status: "Pending",
    uploadedAt: "2 hours ago",
    icon: FileText,
  },
];

const statusStyles = {
  Verified: "bg-green-500/20 text-green-400",
  Pending: "bg-orange-500/20 text-orange-400",
  Rejected: "bg-red-500/20 text-red-400",
};

const RecentDocumentUploads = () => {
  return (
    <div className="border border-slate-800 rounded-2xl p-5 h-[350px] overflow-auto  hide-scroll  ">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-white text-lg font-semibold">
          Recent Document Uploads
        </h2>

        <button className="text-blue-400 text-sm hover:text-blue-300">
          View All
        </button>
      </div>

      <div className="space-y-4  ">
        {documents.map((doc, index) => {
          const Icon = doc.icon;

          return (
            <div
              key={index}
              className="flex  items-center justify-between border-b border-slate-800 pb-4 last:border-0"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <Icon
                    size={18}
                    className="text-blue-400"
                  />
                </div>

                <div>
                  <h3 className="text-white text-sm font-medium">
                    {doc.document}
                  </h3>

                  <p className="text-xs text-slate-400">
                    {doc.vehicleId} • {doc.branch}
                  </p>

                  <p className="text-xs text-slate-500">
                    Uploaded by {doc.uploadedBy}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${statusStyles[doc.status]}`}
                  >
                    {doc.status}
                  </span>

                  <p className="text-xs text-slate-500 mt-1">
                    {doc.uploadedAt}
                  </p>
                </div>

                <button className="text-slate-400 hover:text-white">
                  <MoreVertical size={18} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentDocumentUploads;