import React from "react";

export type BadgeVariant = "info" | "success" | "warning" | "error" | "neutral";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({ variant = "neutral", className = "", children, ...props }: BadgeProps) {
  const getVariantStyles = (): React.CSSProperties => {
    switch (variant) {
      case "info":
        return {
          backgroundColor: "var(--sys-color-role-primary-color-role-primary-container)",
          color: "var(--sys-color-role-primary-color-role-on-primary-container)",
        };
      case "success":
        return {
          backgroundColor: "var(--sys-color-role-success-color-role-success-container)",
          color: "var(--sys-color-role-success-color-role-on-success-container)",
        };
      case "warning":
        return {
          backgroundColor: "var(--sys-color-role-warning-color-role-warning-container)",
          color: "var(--sys-color-role-warning-color-role-on-warning-container)",
        };
      case "error":
        return {
          backgroundColor: "var(--sys-color-role-error-color-role-error-container)",
          color: "var(--sys-color-role-error-color-role-on-error-container)",
        };
      case "neutral":
        return {
          backgroundColor: "var(--sys-color-role-neutral-color-role-surface-variant)",
          color: "var(--sys-color-role-neutral-color-role-on-surface-variant)",
        };
    }
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 whitespace-nowrap ${className}`}
      style={{
        ...getVariantStyles(),
        fontSize: "var(--sys-typography-label-style-label-small-font-size)",
        fontWeight: "var(--sys-typography-label-style-label-small-font-weight)"
      }}
      {...props}
    >
      {children}
    </span>
  );
}
