"use client";

import React, { useEffect } from "react";

export type NotificationType = "success" | "error" | "warning" | "info";

export interface NotificationProps {
  id: string;
  type: NotificationType;
  title: string;
  message?: string;
  onDismiss: (id: string) => void;
  duration?: number;
}

export function Notification({ id, type, title, message, onDismiss, duration = 5000 }: NotificationProps) {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onDismiss(id);
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [id, duration, onDismiss]);

  const getTypeStyles = (): React.CSSProperties => {
    switch (type) {
      case "success":
        return {
          backgroundColor: "var(--sys-color-role-success-color-role-success-container)",
          color: "var(--sys-color-role-success-color-role-on-success-container)",
          borderLeft: "4px solid var(--sys-color-role-success-color-role-success-color)"
        };
      case "error":
        return {
          backgroundColor: "var(--sys-color-role-error-color-role-error-container)",
          color: "var(--sys-color-role-error-color-role-on-error-container)",
          borderLeft: "4px solid var(--sys-color-role-error-color-role-error-color)"
        };
      case "warning":
        return {
          backgroundColor: "var(--sys-color-role-warning-color-role-warning-container)",
          color: "var(--sys-color-role-warning-color-role-on-warning-container)",
          borderLeft: "4px solid var(--sys-color-role-warning-color-role-warning-color)"
        };
      case "info":
        return {
          backgroundColor: "var(--sys-color-role-neutral-color-role-surface-container-l2)",
          color: "var(--sys-color-role-neutral-color-role-on-surface)",
          borderLeft: "4px solid var(--sys-color-role-primary-color-role-primary-color)"
        };
    }
  };

  return (
    <div
      className="pointer-events-auto flex w-full max-w-md flex-col gap-1 rounded-lg p-4 shadow-lg transition-all"
      style={getTypeStyles()}
    >
      <div className="flex justify-between items-start">
        <h4 
          className="font-medium"
          style={{ fontSize: "var(--sys-typography-title-style-title-small-font-size)" }}
        >
          {title}
        </h4>
        <button
          onClick={() => onDismiss(id)}
          className="ml-4 shrink-0 opacity-70 hover:opacity-100 focus:outline-none"
        >
          <span className="sr-only">Close</span>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      {message && (
        <p style={{ fontSize: "var(--sys-typography-body-style-body-medium-font-size)", opacity: 0.9 }}>
          {message}
        </p>
      )}
    </div>
  );
}
