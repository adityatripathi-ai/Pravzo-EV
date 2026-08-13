import { useState } from "react";
import AppShell from "../components/AppShell";
import VehicleDocumentCards from "../vechileDocuments/VehicleDocumentCards";
import VehicleDocumentsTable from "../vechileDocuments/VechileDocumentsTable";
import DocumentOverview from "../vechileDocuments/DocumentOverview";
import DocumentExpirySummary from "../vechileDocuments/DocumentExpirySummary";
import DocumentsByType from "../vechileDocuments/DocumentsByType";
import TopExpiringDocuments from "../vechileDocuments/TopExpiringDocuments";
import DocumentsByBranch from "../vechileDocuments/DocumentsByBranch";
import RecentDocumentUploads from "../vechileDocuments/RecentDocumentUploads";
import VehicleDocumentWorkflow from "../vechileDocuments/VechileDocumentWorkflow";

const VechileDocuments = () => {
  return (
    <div className="relative bg-[#0f0f0f] min-h-screen text-white overflow-x-hidden">
      <AppShell
        title="Vehicle Documents"
        subtitle="Manage and track all vehicle documents and compliance"
        sidebarFrom="md"
      >

        {/* ── Stats Cards ── */}
        <div className="px-4 md:px-6 pt-5">
          <VehicleDocumentCards />
        </div>

        {/* ── Main Layout: Content + Right Sidebar ── */}
        <div className="flex min-h-0">

          {/* ── Left/Center ── */}
          <div className="flex-1 min-w-0 overflow-x-hidden">

            {/* Table */}
            <div className="px-4 md:px-6 pt-5 pb-2">
              <VehicleDocumentsTable />
            </div>

            {/* Mobile pe sidebar content yahan show hoga */}
            <div className="xl:hidden px-4 md:px-6 pt-4 flex flex-col gap-4">
              <DocumentOverview />
              <DocumentExpirySummary />
            </div>

          </div>

          {/* ── Right Sidebar (only xl+) ── */}
          <aside className="hidden xl:flex flex-col w-[300px] 2xl:w-[340px] shrink-0 border-l border-[#1b2330] sticky top-0 self-start">
            <div className="p-5 flex flex-col gap-5">
              <DocumentOverview />
              <DocumentExpirySummary />
            </div>
          </aside>

        </div>

        {/* ── Bottom 4 Cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 px-4 md:px-6 py-5">
          <div className="w-full">
            <DocumentsByType />
          </div>
          <div className="w-full">
            <TopExpiringDocuments />
          </div>
          <div className="w-full">
            <DocumentsByBranch />
          </div>
          <div className="w-full">
            <RecentDocumentUploads />
          </div>
        </div>

        {/* ── Workflow ── */}
        <div className="px-4 md:px-6 pb-6">
          <VehicleDocumentWorkflow />
        </div>

      </AppShell>
    </div>
  );
};

export default VechileDocuments;