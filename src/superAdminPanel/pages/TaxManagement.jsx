import { useState } from "react";
import AppShell from "../components/AppShell";
import { Plus } from "lucide-react";



import InvoiceStatesCards from "../invoices/InvoiceStatesCards";
import InvoiceTable from "../invoices/InvoiceTable";
import InvoicesByStatus from "../invoices/InvoicesByStatus";
import InvoiceSummary from "../invoices/InvoiceSummary";
import TopPartnersByInvoice from "../invoices/TopPartnerByInvoice";
import InvoiceWorkflow from "../invoices/InvoiceWorkflow";
import TaxManagementCards from "../taxManagement/TaxManagementCards";
import TaxCollectionByType from "../taxManagement/TaxCollectionByType";
import TaxSummary from "../taxManagement/TaxSummary";
import UpcomingReturns from "../taxManagement/UpcomingReturns";
import TaxWorkflow from "../taxManagement/TaxWorkflow";
import TaxManagementTable from "../taxManagement/TaxManagementTable";

const TaxManagement = () => {
  return (
    <div className="relative bg-[#0f0f0f] min-h-screen text-white overflow-x-hidden">
      <AppShell title="Tax Management"
  subtitle="Manage Taxes, GST  tax report and filling" sidebarFrom="md">

        

        {/* ── Main Layout: Content + Right Sidebar ── */}
        <div className="flex min-h-0">

          {/* ── Left/Center: Stats + Table ── */}
          <div className="flex-1 min-w-0 overflow-x-hidden">

            {/* Stats Cards Row */}
            <div className="px-5 md:px-6 pt-5">
              <TaxManagementCards/>
            </div>

            {/* Notification Table  */}
            <div className="px-5 md:px-6 pt-5 pb-6">
              <TaxManagementTable />
            </div>

              {/* Notification Workflow  */}
            <div className="px-5 md:px-6 pb-6">
              <TaxWorkflow />
            </div>
          

          </div>

          {/* ── Right Sidebar ── */}
          <aside className="hidden xl:flex flex-col w-[300px] 2xl:w-[340px] shrink-0 border-l border-[#1b2330] gap-0">
            <div className="p-5 flex flex-col gap-5">
              <TaxCollectionByType />
              <TaxSummary />
              <UpcomingReturns/>              
            </div>
          </aside>

        </div>
      </AppShell>
    </div>
  );
};

export default TaxManagement;