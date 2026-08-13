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
import MaintenanceStatesCards from "../maintenance/MaintenanceStatesCards";
import MaintenanceTable from "../maintenance/MaintenanceTable";
import MaintenanceStatusDistribution from "../maintenance/MaintenanceStatusDistribution";
import MaintenanceSummary from "../maintenance/MaintenanceSummary";
import MaintenanceByType from "../maintenance/MaintenanceByType";
import MaintenanceByPriority from "../maintenance/MaintenanceByPriority";
import MaintenanceCostOverview from "../maintenance/MaintenanceCostOverview";
import TopMaintenanceIssue from "../maintenance/TopMaintenanceIssue";
import MaintenanceWorkflow from "../maintenance/MaintenanceWorkflow";

const Maintenance = () => {
  return (
    <div className="relative bg-[#0f0f0f] min-h-screen text-white overflow-x-hidden">
      <AppShell
        title="Maintenance "
        subtitle="Track and manage all vehicle maintenance activities"
        sidebarFrom="md"
      >

        {/* ── Stats Cards ── */}
        <div className="px-4 md:px-6 pt-5">
          <MaintenanceStatesCards />
        </div>

        {/* ── Main Layout: Content + Right Sidebar ── */}
        <div className="flex min-h-0">

          {/* ── Left/Center ── */}
          <div className="flex-1 min-w-0 overflow-x-hidden">

            {/* Table */}
            <div className="px-4 md:px-6 pt-5 pb-2">
              <MaintenanceTable />
            </div>

            {/* Mobile pe sidebar content yahan show hoga */}
            <div className="xl:hidden px-4 md:px-6 pt-4 flex flex-col gap-4">
              <MaintenanceStatusDistribution />
              <MaintenanceSummary />
            </div>

          </div>

          {/* ── Right Sidebar (only xl+) ── */}
          <aside className="hidden xl:flex flex-col w-[300px] 2xl:w-[340px] shrink-0 border-l border-[#1b2330] sticky top-0 self-start">
            <div className="p-5 flex flex-col gap-5">
             <MaintenanceStatusDistribution />
              <MaintenanceSummary />
            </div>
          </aside>

        </div>

        {/* ── Bottom 4 Cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 px-4 md:px-6 py-5">
          <div className="w-full">
            <MaintenanceByType />
          </div>
          <div className="w-full">
            <MaintenanceByPriority />
          </div>
          <div className="w-full">
            <MaintenanceCostOverview />
          </div>
          <div className="w-full">
            <TopMaintenanceIssue />
          </div>
        </div>

        {/* ── Workflow ── */}
        <div className="px-4 md:px-6 pb-6">
          <MaintenanceWorkflow />
        </div>

      </AppShell>
    </div>
  );
};

export default Maintenance;