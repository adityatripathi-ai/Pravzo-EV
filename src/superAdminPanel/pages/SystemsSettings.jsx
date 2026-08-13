import { useState } from "react";
import { Save } from "lucide-react";
import AppShell from "../components/AppShell";

// ── All Setting Components ──────────────────────────────────────────
import GeneralSettingsForm from "../systemsSettings.jsx/GeneralSettingsForm";
import MaintenanceMode from "../systemsSettings.jsx/MaintenanceMode";
import RegistrationSettings from "../systemsSettings.jsx/RegistrationSettings";
import DataRetention from "../systemsSettings.jsx/DataRetention";
import SystemModules from "../systemsSettings.jsx/SystemModules";
import SystemInformation from "../systemsSettings.jsx/SystemInformation";
import SystemActions from "../systemsSettings.jsx/SystemActions";
import SystemStatesCards from "../systemsSettings.jsx/SystemStatesCards";
import SettingsTabs from "../systemsSettings.jsx/SettingsTabs";
import SystemQuickActions from "../systemsSettings.jsx/SystemQuickActions";

const SystemsSettings = () => {
  const [activeTab, setActiveTab] = useState("General Settings");

  return (
    <div className="bg-[#070707] min-h-screen text-white overflow-x-hidden">
      <AppShell
        title="System Settings"
        subtitle="Manage platform configurations, preferences, and system controls"
        sidebarFrom="md"
      >
        {/* ── Page Layout: Main + Right Sidebar ── */}
        <div className="flex gap-4 w-full items-start">

          {/* ── LEFT: Main Content ── */}
          <div className="flex-1 min-w-0 flex flex-col gap-4 pb-24 md:pb-6">

            {/* Breadcrumb */}
            <p className="text-xs text-gray-400">
              Dashboard{" "}
              <span className="mx-1 text-gray-600">›</span>{" "}
              <span className="text-white font-medium">System Settings</span>
            </p>

            {/* 1. Status Cards */}
            <SystemStatesCards />

            {/* 2. Tabs */}
            <SettingsTabs active={activeTab} onChange={setActiveTab} />

            {/* 3. Tab Content */}
            {activeTab === "General Settings" && (
              <>
                {/* Form + Quick Actions side by side */}
                <div className="grid grid-cols-1 xl:grid-cols-[1fr_200px] gap-4">
                  <GeneralSettingsForm />
                  <SystemQuickActions />
                </div>

                {/* Maintenance / Registration / Data Retention */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <MaintenanceMode />
                  <RegistrationSettings />
                  <DataRetention />
                </div>

                {/* System Modules - Full Width */}
               
              </>
            )}

            {/* Placeholder for other tabs */}
            {activeTab !== "General Settings" && (
              <div className="bg-[#111] border border-[#222] rounded-xl p-10 flex items-center justify-center text-gray-500 text-sm">
                {activeTab} — Coming Soon
              </div>
            )}


          </div>

          {/* ── RIGHT: Sidebar (hidden on mobile) ── */}
          <div className="hidden xl:flex flex-col gap-4 w-[260px] shrink-0 sticky top-4">
            <SystemInformation />
            <SystemActions />
          </div>

        </div>
       <SystemModules />
      </AppShell>
    </div>
  );
};

export default SystemsSettings;