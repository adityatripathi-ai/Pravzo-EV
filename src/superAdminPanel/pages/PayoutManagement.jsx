import { useState } from "react";
import AppShell from "../components/AppShell";
import { Plus } from "lucide-react";


import AuditLogTable from "../auditLogs/AuditLogTable";
import AuditLogWorkflow from "../auditLogs/AuditLogWorkflow";
import LogsBySeverity from "../auditLogs/LogsBySeverity";
import LogsByModule from "../auditLogs/LogsByModule";
import AuditRecentActivity from "../auditLogs/AuditRecentActivity";
import AuditQuickAction from "../auditLogs/AuditQuickAction";
import PayoutManagementCards from "../payoutManagement/PayoutManagementCards";
import PayoutsByType from "../payoutManagement/PayoutsByType";
import PayoutStatusOverview from "../payoutManagement/PayoutStatusOverview";
import TopPayoutBranches from "../payoutManagement/TopPayoutBranches";
import PayoutTable from "../payoutManagement/PayoutTable";

const PayoutManagement = () => {
  return (
    <div className="relative bg-[#0f0f0f] min-h-screen text-white overflow-x-hidden">
      <AppShell title="Payout Management"
  subtitle="Manage and track all payouts to riders, partners and branches" sidebarFrom="md">

        

        {/* ── Main Layout: Content + Right Sidebar ── */}
        <div className="flex min-h-0">

          {/* ── Left/Center: Stats + Table ── */}
          <div className="flex-1 min-w-0 overflow-x-hidden">

            {/* Stats Cards Row */}
            <div className="px-5 md:px-6 pt-5">
              <PayoutManagementCards/>
            </div>

            {/* Notification Table  */}
            <div className="px-5 md:px-6 pt-5 pb-6">
              <PayoutTable />
            </div>

              {/* Notification Workflow  */}
            <div className="px-5 md:px-6 pb-6">
              {/* <AuditLogWorkflow /> */}
            </div>
          

          </div>

          {/* ── Right Sidebar ── */}
          <aside className="hidden xl:flex flex-col w-[300px] 2xl:w-[340px] shrink-0 border-l border-[#1b2330] gap-0">
            <div className="p-5 flex flex-col gap-5">
              <PayoutsByType />
              <PayoutStatusOverview />
              <TopPayoutBranches/>              
            </div>
          </aside>

        </div>
      </AppShell>
    </div>
  );
};

export default PayoutManagement;