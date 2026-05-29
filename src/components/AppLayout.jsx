import { useState } from "react";
import AppShell from "./AppShell";
import Footer from "./Footer";
import { X } from "lucide-react";

export default function AppLayout({
  children,
  rightPanel,
  mobilePanelTitle = "Details",
  showMobilePanelBar = true,
}) {
  const [panelOpen, setPanelOpen] = useState(false);

  const stickyTop = "top-[calc(var(--app-header-h)+var(--app-header-gap))]";
  const stickyMaxH =
    "max-h-[calc(100vh-var(--app-header-h)-var(--app-header-gap))]";

  return (
    <div className="bg-[#070707] min-h-screen text-white overflow-x-hidden">
      <AppShell sidebarFrom="lg">
        <div className="flex flex-col xl:flex-row min-w-0 w-full">
          <div
            className={`flex-1 min-w-0 p-3 sm:p-4 md:p-6 text-[16px] ${
              showMobilePanelBar
                ? "pb-[calc(4.5rem+env(safe-area-inset-bottom))] xl:pb-6"
                : "pb-6"
            }`}
          >
            {children}
          </div>

          {rightPanel && (
            <aside
            className={`hidden xl:flex flex-col w-[340px] 2xl:w-[360px] shrink-0 border-l border-[#1f1f1f] p-5 md:p-6 bg-[#070707] sticky ${stickyTop} ${stickyMaxH} overflow-y-auto hide-scroll text-[16px] text-white`}
            >
              {rightPanel}
            </aside>
          )}
        </div>
          <Footer />
      </AppShell>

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
