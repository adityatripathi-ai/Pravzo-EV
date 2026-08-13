import { useState } from "react";
import AppShell from "../components/AppShell";
import { Plus } from "lucide-react";





import FinanceOverviewCards from "../financeOverview/FinanceOverviewCards";
import TransactionsByType from "../financeOverview/TransactionsByType";
import RevenueByModule from "../financeOverview/RevenueByModule";
import TopRevenueBranches from "../financeOverview/TopRevenueBranches";
import FinanceQuickAction from "../financeOverview/FinanceQuickAction";
import FinanceOverviewWorkflow from "../financeOverview/FinanceOverviewWorkflow";
import FinanceOverviewTable from "../financeOverview/FinanceOverviewTable";

const FinanceOverview = () => {
  return (
    <div className="relative bg-[#0f0f0f] min-h-screen text-white overflow-x-hidden">
      <AppShell title="FinanceOverview"
  subtitle="Track and monitor all financial, revenue, expences and settelment" sidebarFrom="md">

        

        {/* ── Main Layout: Content + Right Sidebar ── */}
        <div className="flex min-h-0">

          {/* ── Left/Center: Stats + Table ── */}
          <div className="flex-1 min-w-0 overflow-x-hidden">

            {/* Stats Cards Row */}
            <div className="px-5 md:px-6 pt-5">
              <FinanceOverviewCards />
            </div>

            {/*  Table  */}
            <div className="px-5 md:px-6 pt-5 pb-6">
              <FinanceOverviewTable />
            </div>

              {/* Notification Workflow  */}
            <div className="px-5 md:px-6 pb-6">
              <FinanceOverviewWorkflow />
            </div>
          

          </div>

          {/* ── Right Sidebar ── */}
          <aside className="hidden xl:flex flex-col w-[300px] 2xl:w-[340px] shrink-0 border-l border-[#1b2330] gap-0 sticky top-0 min-h-screen">
            <div className="p-5 flex flex-col gap-5">
              <TransactionsByType />
              <RevenueByModule />
              <TopRevenueBranches />
              <FinanceQuickAction/>
            </div>
          </aside>

        </div>
      </AppShell>
    </div>
  );
};

export default FinanceOverview;