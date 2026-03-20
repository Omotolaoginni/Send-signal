import React from "react";
import Link from "next/link";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen w-full overflow-hidden" style={{ backgroundColor: "var(--sys-color-role-neutral-color-role-surface-container-l2)" }}>
      {/* Sidebar */}
      <aside className="w-64 border-r shrink-0 flex flex-col" style={{ backgroundColor: "var(--sys-color-role-neutral-color-role-surface)", borderColor: "var(--sys-color-role-input-border-border-default)" }}>
        <div className="p-6 border-b" style={{ borderColor: "var(--sys-color-role-input-border-border-subtle)" }}>
          <h1 style={{ color: "var(--sys-color-role-primary-color-role-primary-color)", fontSize: "var(--sys-typography-title-style-title-large-font-size)", fontWeight: "bold" }}>
            Send Signal
          </h1>
        </div>
        
        <nav className="flex-1 p-4 flex flex-col gap-2">
          <Link href="/dashboard" className="px-3 py-2 rounded-md hover:bg-black/5" style={{ color: "var(--sys-color-role-neutral-color-role-on-surface)" }}>Overview</Link>
          <Link href="/dashboard/leads" className="px-3 py-2 rounded-md hover:bg-black/5" style={{ color: "var(--sys-color-role-neutral-color-role-on-surface)" }}>Leads</Link>
          <Link href="/dashboard/templates" className="px-3 py-2 rounded-md hover:bg-black/5" style={{ color: "var(--sys-color-role-neutral-color-role-on-surface)" }}>Templates</Link>
          <Link href="/dashboard/campaigns" className="px-3 py-2 rounded-md hover:bg-black/5" style={{ color: "var(--sys-color-role-neutral-color-role-on-surface)" }}>Campaigns</Link>
          <Link href="/dashboard/messages" className="px-3 py-2 rounded-md hover:bg-black/5" style={{ color: "var(--sys-color-role-neutral-color-role-on-surface)" }}>Inbox</Link>
          <Link href="/dashboard/analytics" className="px-3 py-2 rounded-md hover:bg-black/5" style={{ color: "var(--sys-color-role-neutral-color-role-on-surface)" }}>Analytics</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-8">
        {children}
      </main>
    </div>
  );
}
