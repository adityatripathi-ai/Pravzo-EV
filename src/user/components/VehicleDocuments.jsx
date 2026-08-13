import { useState } from "react";
import AppLayout from "./AppLayout";
import NeedHelp from "./NeedHelp";
import bikeImg2 from "../../assets/BikeImg2.png";
import {
  Gauge,
  Zap,
  Bolt,
  FileText,
  Shield,
  Receipt,
  FileCheck,
  Download,
  Share2,
  AlertCircle,
  ExternalLink,
  Copy,
  CheckCircle2,
  Lock,
} from "lucide-react";

const tabs = [
  "All Documents",
  "Registration",
  "Insurance",
  "Permits",
  "Other Documents",
];

const documents = [
  {
    id: "reg",
    title: "Registration Certificate",
    number: "KA-01-AB-1234",
    expiry: "12 Dec 2026",
    category: "Registration",
    icon: FileText,
    iconBg: "bg-blue-500/15 text-blue-400",
  },
  {
    id: "ins",
    title: "Insurance Certificate",
    number: "INS-2025-88921",
    expiry: "05 Aug 2025",
    category: "Insurance",
    icon: Shield,
    iconBg: "bg-green-500/15 text-green-400",
  },
  {
    id: "tax",
    title: "Road Tax Receipt",
    number: "RT-7782341",
    expiry: "31 Mar 2026",
    category: "Other Documents",
    icon: Receipt,
    iconBg: "bg-yellow-500/15 text-yellow-400",
  },
  {
    id: "permit",
    title: "Commercial Permit",
    number: "CP-BLR-4521",
    expiry: "20 Jan 2026",
    category: "Permits",
    icon: FileCheck,
    iconBg: "bg-purple-500/15 text-purple-400",
  },
  {
    id: "pollution",
    title: "Pollution Certificate",
    number: "PUC-992341",
    expiry: "15 Jun 2025",
    category: "Other Documents",
    icon: FileText,
    iconBg: "bg-orange-500/15 text-orange-400",
  },
  {
    id: "id",
    title: "Rider ID Proof",
    number: "XXXX-4521",
    expiry: "—",
    category: "Other Documents",
    icon: FileCheck,
    iconBg: "bg-pink-500/15 text-pink-400",
  },
];

const vehicleDetails = [
  ["Vehicle ID", "PRV-X1-2025"],
  ["Registration No.", "KA-01-AB-1234"],
  ["Purchase Date", "18 May 2025"],
  ["Plan", "Weekly"],
  ["Rental Validity", "25 May 2025"],
];

const quickActions = [
  { icon: Download, label: "Download All Documents" },
  { icon: Share2, label: "Share Documents" },
  { icon: AlertCircle, label: "Report an Issue" },
];

function VehicleSummaryPanel() {
  return (
    <div className="flex flex-col text-[16px] text-white">
      <h3 className="font-bold text-[16px] text-white mb-5 hidden xl:block">Vehicle Summary</h3>

      <div className="bg-[#0f0f0f] rounded-xl sm:rounded-2xl border border-[#1f1f1f] overflow-hidden">
        <img src={bikeImg2} alt="Pravazo X1" className="w-full h-[90px] object-cover" />
        <div className="p-4">
          <h4 className="font-bold text-[16px] text-white">Pravazo X1</h4>
          <ul className="mt-3 space-y-2.5">
            {vehicleDetails.map(([label, value]) => (
              <li key={label} className="flex justify-between gap-2 text-[16px]">
                <span className="text-white">{label}</span>
                <span className="font-medium text-white text-right">{value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4 bg-[#0f0f0f] rounded-xl sm:rounded-2xl border border-[#1f1f1f] p-4">
        <p className="text-[16px] text-white uppercase tracking-wider font-semibold mb-3">
          Quick Actions
        </p>
        <ul className="space-y-2">
          {quickActions.map(({ icon: Icon, label }) => (
            <li key={label}>
              <button
                type="button"
                className="w-full flex items-center gap-3 bg-[#111] hover:bg-[#151515] rounded-xl px-3 py-2.5 border border-[#1f1f1f] text-left transition-colors"
              >
                <Icon className="w-4 h-4 text-green-500 shrink-0" />
                <span className="text-[16px] font-medium text-white">{label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <NeedHelp />
    </div>
  );
}

export default function VehicleDocuments() {
  const [activeTab, setActiveTab] = useState("All Documents");

  const filtered =
    activeTab === "All Documents"
      ? documents
      : documents.filter((d) => d.category === activeTab);

  return (
    <AppLayout
      rightPanel={<VehicleSummaryPanel />}
      mobilePanelTitle="Vehicle Summary"
    >
      <div className="mb-4 sm:mb-6 text-[16px] text-white">
        <h1 className="font-bold text-[16px] text-white">Vehicle Documents</h1>
        <p className="mt-1 text-[16px] text-white">
          All your vehicle documents at one place.
        </p>
      </div>

      {/* Hero — content left, image right */}
      <div className="bg-[#0f0f0f] border border-[#1f1f1f] rounded-2xl sm:rounded-3xl overflow-hidden mb-6 sm:mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:min-h-[220px]">
          <div className="flex-1 p-5 sm:p-6 md:p-8 flex flex-col justify-center order-2 md:order-1">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <h2 className="font-bold text-[16px] text-white">Pravazo X1</h2>
              <span className="text-[16px] font-semibold text-green-400 bg-green-500/15 px-2.5 py-1 rounded-full">
                Active
              </span>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-[16px] text-white">
              <span className="flex items-center gap-1.5">
                <Gauge className="w-4 h-4 text-green-500 shrink-0" />
                120 km Range
              </span>
              <span className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-green-500 shrink-0" />
                70 km/h Top Speed
              </span>
              <span className="flex items-center gap-1.5">
                <Bolt className="w-4 h-4 text-green-500 shrink-0" />
                12 kW Motor Power
              </span>
            </div>
            <div className="mt-4 flex items-center gap-2 text-[16px] text-white">
              <span className="text-white">Vehicle ID:</span>
              <span className="font-medium text-white">PVZ-X1-2025-000123</span>
              <button
                type="button"
                className="p-1.5 rounded-lg hover:bg-[#1a1a1a] text-green-500"
                aria-label="Copy vehicle ID"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="w-full md:w-[44%] lg:w-[42%] shrink-0 order-1 md:order-2 bg-[#0a0a0a] md:bg-transparent">
            <img
              src={bikeImg2}
              alt="Pravazo X1"
              className="w-full h-[180px] sm:h-[200px] md:h-full md:min-h-[220px] object-contain object-center md:object-right px-4 md:pr-6 md:pl-0"
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 sm:gap-6 overflow-x-auto border-b border-[#1f1f1f] mb-4 sm:mb-6 hide-scroll">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`shrink-0 pb-3 text-[16px] font-medium transition-colors border-b-2 -mb-px
            ${
              activeTab === tab
                ? "text-green-500 border-green-500"
                : "text-white border-transparent hover:text-green-500"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Document grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {filtered.map((doc) => {
          const Icon = doc.icon;
          return (
            <div
              key={doc.id}
              className="bg-[#0f0f0f] border border-[#1f1f1f] rounded-xl sm:rounded-2xl p-4 sm:p-5 hover:border-green-500/30 transition-colors"
            >
              <div className="flex justify-between items-start gap-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${doc.iconBg}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <button
                  type="button"
                  className="p-2 rounded-lg bg-[#111] border border-[#1f1f1f] hover:border-green-500/40 transition-colors"
                  aria-label={`Download ${doc.title}`}
                >
                  <Download className="w-4 h-4 text-green-500" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-3">
                <h3 className="font-bold text-[16px] text-white">{doc.title}</h3>
                <span className="inline-flex items-center gap-1 text-[16px] font-semibold text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3" />
                  Verified
                </span>
              </div>
              <p className="text-[16px] text-white mt-1">ID: {doc.number}</p>
              <p className="text-[16px] text-white mt-0.5">
                Expiry: <span className="text-green-500">{doc.expiry}</span>
              </p>

              <button
                type="button"
                className="mt-4 flex items-center gap-1.5 text-green-500 text-[16px] font-semibold hover:underline"
              >
                View Document
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>

      <p className="mt-6 sm:mt-8 flex items-start gap-2 text-[16px] text-white">
        <Lock className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
        All your documents are secure and encrypted. We never share your documents without your
        permission.
      </p>
    </AppLayout>
  );
}
