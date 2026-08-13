import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { X } from "lucide-react";

/**
 * Shared page shell: fixed header + sidebar + main content.
 * sidebarFrom: "md" (Dashboard) | "lg" (Booking, documents, agreement)
 */
export default function AppShell({
  children,
  sidebarFrom = "md",
  menuButtonClassName,
  title,
  subtitle,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isLg = sidebarFrom === "lg";
  const menuClass = menuButtonClassName ?? (isLg ? "lg:hidden" : "md:hidden");
  const mobileSidebarClass = isLg ? "lg:hidden" : "md:hidden";
  const desktopSidebarClass = isLg ? "hidden lg:block" : "hidden md:block";
  const overlayClass = isLg ? "lg:hidden" : "md:hidden";
  const mainClass = isLg ? "app-main app-main--sidebar-lg" : "app-main app-main--sidebar-md";

  return (
    <>
      <Header onMenuOpen={() => setSidebarOpen(true)} menuButtonClassName={menuClass}  title={title}
  subtitle={subtitle} />

      <div
        className={`fixed top-0 left-0 h-full  w-[280px] bg-[#0a0a0a] p-5 z-50 transition-transform duration-300 overflow-hidden ${mobileSidebarClass}
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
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
          className={`fixed inset-0 bg-black/60 z-40 ${overlayClass}`}
          onClick={() => setSidebarOpen(false)}
          aria-hidden
        />
      )}

      <div className={`app-sidebar-desk p-5 hide-scroll ${desktopSidebarClass}`}>
        <Sidebar />
      </div>

      <div className={mainClass}>{children}</div>
    </>
  );
}
