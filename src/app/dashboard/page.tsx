import React from "react";

export default function DashboardOverview() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h1 style={{ fontSize: "var(--sys-typography-headline-style-headline-medium-font-size)", fontWeight: "bold" }}>Overview</h1>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {/* Metric Cards */}
        {[
          { label: "Total Leads", value: "2,451" },
          { label: "Active Campaigns", value: "3" },
          { label: "Messages Sent", value: "12,940" },
        ].map(metric => (
          <div 
            key={metric.label}
            className="p-6 rounded-xl border flex flex-col gap-2"
            style={{
              backgroundColor: "var(--sys-color-role-neutral-color-role-surface)",
              borderColor: "var(--sys-color-role-input-border-border-default)",
            }}
          >
            <p style={{ color: "var(--sys-color-role-neutral-color-role-on-surface-variant)", fontSize: "var(--sys-typography-label-style-label-medium-font-size)" }}>
              {metric.label}
            </p>
            <p style={{ fontSize: "var(--sys-typography-headline-style-headline-large-font-size)", fontWeight: "bold" }}>
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      <div 
        className="mt-8 p-12 rounded-xl text-center border border-dashed"
        style={{ borderColor: "var(--sys-color-role-input-border-border-default)" }}
      >
        <p style={{ color: "var(--sys-color-role-neutral-color-role-on-surface-variant)" }}>Analytics snapshot will appear here once data is populated.</p>
      </div>
    </div>
  );
}
