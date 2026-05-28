import { useState } from "react";
import Sidebar from "./Sidebar";
import { Bell, User, ChevronDown, Menu, X } from "lucide-react";

export default function AppLayout({
  children,
  rightPanel,
  mobilePanelTitle = "Details",
  showMobilePanelBar = true,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);

  return (
    <div className="bg-[#070707] min-h-screen text-white flex flex-col lg:flex-row overflow-x-hidden">
      <div
        className={`fixed top-0 left-0 h-screen w-[280px] bg-[#0a0a0a] p-5 z-50 transition-transform duration-300 overflow-hidden
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:hidden`}
      >
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="mb-4"
          aria-label="Close menu"
        >
          <X />
        </button>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden
        />
      )}

      <div className="hidden lg:block fixed top-0 left-0 h-screen w-[260px] shrink-0 p-5 border-r border-[#1f1f1f] overflow-hidden bg-[#070707] z-30">
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col xl:flex-row min-w-0 w-full lg:ml-[260px]">
        <div
          className={`flex-1 min-w-0 p-3 sm:p-4 md:p-6 text-[16px] ${
            showMobilePanelBar
              ? "pb-[calc(4.5rem+env(safe-area-inset-bottom))] xl:pb-6"
              : "pb-6"
          }`}
        >
          <div className="flex justify-between items-start sm:items-center mb-4 sm:mb-6 gap-2 sm:gap-3">
            <div className="flex gap-2 sm:gap-3 items-center min-w-0 flex-1">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden shrink-0 p-1.5 -ml-1 rounded-lg hover:bg-[#111]"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h2 className="font-bold text-[16px] text-white leading-snug">
                  Hello, Rider! 👋
                </h2>
                <p className="text-[16px] text-white line-clamp-2 sm:line-clamp-1">
                  Ready to ride and earn today?
                </p>
              </div>
            </div>

            <div className="flex gap-2 sm:gap-3 items-center shrink-0">
              <button
                type="button"
                className="relative p-2 rounded-full bg-[#111] hover:bg-[#1a1a1a]"
                aria-label="Notifications"
              >
                <Bell className="text-green-500 w-4 h-4 sm:w-5 sm:h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full" />
              </button>
              <button
                type="button"
                className="flex items-center gap-1.5 sm:gap-2 bg-[#111] px-2 sm:px-3 py-1.5 sm:py-2 rounded-full text-[16px]"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-green-500" />
                </div>
                <span className="hidden sm:inline font-medium text-white">Rider</span>
                <span className="hidden lg:inline text-green-500 text-[16px]">
                  View Profile
                </span>
                <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white hidden sm:block" />
              </button>
            </div>
          </div>

          {children}
        </div>

        {rightPanel && (
          <aside className="hidden xl:flex flex-col w-[340px] 2xl:w-[360px] shrink-0 border-l border-[#1f1f1f] p-5 md:p-6 bg-[#070707] sticky top-0 max-h-screen overflow-y-auto hide-scroll text-[16px] text-white">
            {rightPanel}
          </aside>
        )}
      </div>

      {rightPanel && showMobilePanelBar && (
        <div className="xl:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#0a0a0a]/95 backdrop-blur-md border-t border-[#1f1f1f] px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={() => setPanelOpen(true)}
            className="w-full bg-green-500 hover:bg-green-400 text-black font-bold py-2.5 rounded-xl text-[16px] transition-colors"
          >
            View {mobilePanelTitle}
          </button>
        </div>
      )}

      {rightPanel && panelOpen && (
        <>
          <div
            className="xl:hidden fixed inset-0 bg-black/60 z-40"
            onClick={() => setPanelOpen(false)}
            aria-hidden
          />
          <div className="xl:hidden fixed bottom-0 left-0 right-0 z-50 max-h-[85vh] overflow-y-auto hide-scroll rounded-t-2xl bg-[#070707] border-t border-[#1f1f1f] p-5 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-[16px] text-white">{mobilePanelTitle}</h3>
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                className="p-2 rounded-lg hover:bg-[#111]"
                aria-label="Close panel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {rightPanel}
          </div>
        </>
      )}
    </div>
  );
}
