import React from "react";

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        backgroundColor: "var(--sys-color-role-neutral-color-role-surface-container-l2)"
      }}
    >
      <main 
        className="w-full max-w-2xl rounded-xl shadow-lg p-8"
        style={{
          backgroundColor: "var(--sys-color-role-neutral-color-role-surface)",
          border: "1px solid var(--sys-color-role-input-border-border-default)"
        }}
      >
        {children}
      </main>
    </div>
  );
}
