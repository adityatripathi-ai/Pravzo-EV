
import { useState } from "react";
import AppShell from "../components/AppShell";
import { Plus } from "lucide-react";


import AllVehiclesCards from "../allVechile/AllVehiclesCards";
import AllVehicleTable from "../allVechile/AllVechileTable";
import StatusDistribution from "../allVechile/StatusDistribution";
import AlertsAndNotifications from "../allVechile/AlertsAndNotifications";
import VehicleSummary from "../allVechile/VechileSummary";
import SummaryOfVechile from "../allVechile/VechileSummary";
import VehicleByLocation from "../allVechile/VechileByLocation";
import VehicleTypeDistribution from "../allVechile/VechileTypeDistribution";
import BatteryLevelDistribution from "../allVechile/BatteryLevelDistribution";
import FinanceOverviewWorkflow from "../financeOverview/FinanceOverviewWorkflow";
import VehiclesWorkflow from "../allVechile/VechilesWorkflow";

const AllVechile = () => {
  return (
    <div className="relative bg-[#0f0f0f] min-h-screen text-white overflow-x-hidden">
      <AppShell title="All Vechile"
  subtitle="View and manage all your vechile in your fleet" sidebarFrom="md">

        

        {/* ── Main Layout: Content + Right Sidebar ── */}
            <div className="px-5 md:px-6 pt-5">
              <AllVehiclesCards />
            </div>
        <div className="flex min-h-0">

          {/* ── Left/Center: Stats + Table ── */}
          <div className="flex-1 min-w-0 overflow-x-hidden">

            {/* Stats Cards Row */}

            {/*  Table  */}
            <div className="px-5 md:px-6 pt-5 pb-6">
              <AllVehicleTable />
            </div>

              {/* Notification Workflow  */}
           

             <div className="flex flex-col xl:flex-row gap-4 mx-5 mb-5 items-start">

          <div className="w-full xl:flex-[5]">
            <VehicleByLocation />
          </div>

          <div className="w-full xl:flex-[3]">
            <VehicleTypeDistribution />
          </div>

          <div className="w-full xl:flex-[4]">
            <BatteryLevelDistribution />
          </div>

        </div>
           

          </div>

          {/* ── Right Sidebar ── */}
          <aside className="hidden xl:flex flex-col w-[300px] 2xl:w-[340px] shrink-0 border-l border-[#1b2330] gap-0 sticky top-0 min-h-screen">
            <div className="p-5 flex flex-col gap-5">
              <StatusDistribution />
              <SummaryOfVechile />
              <AlertsAndNotifications />
              
            </div>
          </aside>

        </div>
      <div className="px-5 md:px-6 pb-6">
              <VehiclesWorkflow/>
            </div>
      </AppShell>
    </div>
  );
};

export default AllVechile;