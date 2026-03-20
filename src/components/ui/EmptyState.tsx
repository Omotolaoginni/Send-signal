import React from "react";
import { Button } from "./Button";

export interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export function EmptyState({ title, description, actionLabel, onAction, icon }: EmptyStateProps) {
  return (
    <div 
      className="flex flex-col items-center justify-center p-12 text-center rounded-lg border border-dashed"
      style={{
        backgroundColor: "var(--sys-color-role-neutral-color-role-surface)",
        borderColor: "var(--sys-color-role-input-border-border-default)",
      }}
    >
      {icon && (
        <div 
          className="mb-4 text-4xl"
          style={{ color: "var(--sys-color-role-neutral-color-role-on-surface-variant)" }}
        >
          {icon}
        </div>
      )}
      <h3 
        className="mb-2"
        style={{
          color: "var(--sys-color-role-neutral-color-role-on-surface)",
          fontSize: "var(--sys-typography-title-style-title-medium-font-size)",
          fontWeight: "var(--sys-typography-title-style-title-medium-font-weight)",
          lineHeight: "var(--sys-typography-title-style-title-medium-line-height)",
        }}
      >
        {title}
      </h3>
      <p 
        className="mb-6 max-w-sm"
        style={{
          color: "var(--sys-color-role-neutral-color-role-on-surface-variant)",
          fontSize: "var(--sys-typography-body-style-body-medium-font-size)",
          lineHeight: "var(--sys-typography-body-style-body-medium-line-height)",
        }}
      >
        {description}
      </p>
      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
