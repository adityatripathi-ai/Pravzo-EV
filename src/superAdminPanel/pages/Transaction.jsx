import { useState } from "react";
import AppShell from "../components/AppShell";
import { Plus } from "lucide-react";

import TransactionStatesCards from "../transaction/TransactionStatesCards";
import TransactionsTable from "../transaction/TransactionsTable";

const Transaction = () => {
  return (
    <div className="relative bg-[#0f0f0f] min-h-screen text-white overflow-x-hidden">
      <AppShell title="Transactions"
  subtitle="Track and manage all financial transaction in the system" sidebarFrom="md">

        

        {/* ── Main Layout: Content + Right Sidebar ── */}
        <div className="flex min-h-0">

          {/* ── Left/Center: Stats + Table ── */}
          <div className="flex-1 min-w-0 overflow-x-hidden">

            {/* Stats Cards Row */}
            <div className="px-5 md:px-6 pt-5">
              <TransactionStatesCards />
            </div>

            {/* Notification Table  */}
            <div className="px-5 md:px-6 pt-5 pb-6">
              <TransactionsTable />
            </div>

              
          

          </div>

          

        </div>
      </AppShell>
    </div>
  );
};

export default Transaction;