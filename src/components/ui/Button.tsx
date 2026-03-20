import React from "react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "danger" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  isLoading,
  className = "",
  children,
  ...props
}: ButtonProps) {
  // We use inline styles for colors and typography to strictly adhere to design-tokens.css
  // Tailwind is used for flexbox, spacing, borders, outlines, etc.

  const getVariantStyles = (): React.CSSProperties => {
    switch (variant) {
      case "primary":
        return {
          backgroundColor: "var(--sys-color-role-primary-color-role-primary-color)",
          color: "var(--sys-color-role-primary-color-role-on-primary)",
          border: "none",
        };
      case "secondary":
        return {
          backgroundColor: "var(--sys-color-role-secondary-color-role-secondary-container)",
          color: "var(--sys-color-role-secondary-color-role-on-secondary-container)",
          border: "none",
        };
      case "outline":
        return {
          backgroundColor: "transparent",
          color: "var(--sys-color-role-primary-color-role-primary-color)",
          border: "1px solid var(--sys-color-role-input-border-border-default)",
        };
      case "danger":
        return {
          backgroundColor: "var(--sys-color-role-error-color-role-error-color)",
          color: "var(--sys-color-role-error-color-role-on-error)",
          border: "none",
        };
      case "ghost":
        return {
          backgroundColor: "transparent",
          color: "var(--sys-color-role-neutral-color-role-on-surface)",
          border: "none",
        };
    }
  };

  const getSizeStyles = (): React.CSSProperties => {
    switch (size) {
      case "sm":
        return {
          fontSize: "var(--sys-typography-label-style-label-small-font-size)",
          lineHeight: "var(--sys-typography-label-style-label-small-line-height)",
          fontWeight: "var(--sys-typography-label-style-label-small-font-weight)",
        };
      case "md":
        return {
          fontSize: "var(--sys-typography-label-style-label-medium-font-size)",
          lineHeight: "var(--sys-typography-label-style-label-medium-line-height)",
          fontWeight: "var(--sys-typography-label-style-label-medium-font-weight)",
        };
      case "lg":
        return {
          fontSize: "var(--sys-typography-label-style-label-large-font-size)",
          lineHeight: "var(--sys-typography-label-style-label-large-line-height)",
          fontWeight: "var(--sys-typography-label-style-label-large-font-weight)",
        };
    }
  };

  const getPaddingClass = () => {
    switch (size) {
      case "sm": return "px-3 py-1.5";
      case "md": return "px-4 py-2";
      case "lg": return "px-6 py-3";
    }
  };

  const baseClasses = "inline-flex items-center justify-center rounded-md font-medium transition-opacity disabled:opacity-50 disabled:cursor-not-allowed outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500/50";
  const paddingClass = getPaddingClass();

  return (
    <button
      className={`${baseClasses} ${paddingClass} ${className}`}
      style={{ ...getVariantStyles(), ...getSizeStyles() }}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : null}
      {children}
    </button>
  );
}
