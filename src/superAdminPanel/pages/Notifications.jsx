import { useState } from "react";
import AppShell from "../components/AppShell";
import { Plus } from "lucide-react";
import NotificationStatesCards from "../notificationss/NotificationStatesCards";
import NotificationOverview from "../notificationss/NotificationsOverview";
import NotificationChannels from "../notificationss/NotificationChannels";
import NotificationRecentActivity from "../notificationss/NotificationRecentActivity";
import NotificationQuickAction from "../notificationss/NotificationQuickAction";
import NotificationTable from "../notificationss/NotificationTable";
import NotificationWorkflow from "../notificationss/NotificationWorkflow";

const Notifications = () => {
  return (
    <div className="relative bg-[#0f0f0f] min-h-screen text-white overflow-x-hidden">
      <AppShell title="Notification Dashboard"
  subtitle="" sidebarFrom="md">

        

        {/* ── Main Layout: Content + Right Sidebar ── */}
        <div className="flex min-h-0">

          {/* ── Left/Center: Stats + Table ── */}
          <div className="flex-1 min-w-0 overflow-x-hidden">

            {/* Stats Cards Row */}
            <div className="px-5 md:px-6 pt-5">
              <NotificationStatesCards />
            </div>

            {/* Notification Table  */}
            <div className="px-5 md:px-6 pt-5 pb-6">
              <NotificationTable />
            </div>

              {/* Notification Workflow  */}
            <div className="px-5 md:px-6 pb-6">
              <NotificationWorkflow />
            </div>
          

          </div>

          {/* ── Right Sidebar ── */}
          <aside className="hidden xl:flex flex-col w-[300px] 2xl:w-[340px] shrink-0 border-l border-[#1b2330] gap-0 sticky top-0 min-h-screen">
            <div className="p-5 flex flex-col gap-5">
              <NotificationOverview />
              <NotificationChannels />
              <NotificationRecentActivity />
              <NotificationQuickAction />
            </div>
          </aside>

        </div>
      </AppShell>
    </div>
  );
};

export default Notifications;