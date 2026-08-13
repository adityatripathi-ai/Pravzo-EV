import { useState } from "react";
import AppShell from "../components/AppShell";
import { Plus } from "lucide-react";


import PayoutManagementCards from "../payoutManagement/PayoutManagementCards";
import PayoutsByType from "../payoutManagement/PayoutsByType";
import PayoutStatusOverview from "../payoutManagement/PayoutStatusOverview";
import TopPayoutBranches from "../payoutManagement/TopPayoutBranches";
import PayoutTable from "../payoutManagement/PayoutTable";
import CommissionStatesCards from "../commisionManagement/CommisionStatesCards";
import CommissionByType from "../commisionManagement/CommissionByType";
import TopEarningPartners from "../commisionManagement/TopEarningPartners";
import TopBranchesByCommission from "../commisionManagement/TopBranchesByComission";
import CommissionManagementTable from "../commisionManagement/CommisionManagementTable";

const CommisionManagement = () => {
  return (
    <div className="relative bg-[#0f0f0f] min-h-screen text-white overflow-x-hidden">
      <AppShell title="Comission Management"
  subtitle="Manage and track all comission to partners, branches and transaction" sidebarFrom="md">

        

        {/* ── Main Layout: Content + Right Sidebar ── */}
        <div className="flex min-h-0">

          {/* ── Left/Center: Stats + Table ── */}
          <div className="flex-1 min-w-0 overflow-x-hidden">

            {/* Stats Cards Row */}
            <div className="px-5 md:px-6 pt-5">
              <CommissionStatesCards/>
            </div>

            {/* Notification Table  */}
            <div className="px-5 md:px-6 pt-5 pb-6">
              <CommissionManagementTable />
            </div>

              {/* Notification Workflow  */}
            <div className="px-5 md:px-6 pb-6">
              {/* <AuditLogWorkflow /> */}
            </div>
          

          </div>

          {/* ── Right Sidebar ── */}
          <aside className="hidden xl:flex flex-col w-[300px] 2xl:w-[340px] shrink-0 border-l border-[#1b2330] gap-0">
            <div className="p-5 flex flex-col gap-5">
              <CommissionByType />
              <TopEarningPartners />
              <TopBranchesByCommission/>              
            </div>
          </aside>

        </div>
      </AppShell>
    </div>
  );
};

export default CommisionManagement;