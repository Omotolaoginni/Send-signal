import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", label, error, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1 w-full">
        {label && (
          <label 
            className="font-medium"
            style={{ 
              fontSize: "var(--sys-typography-label-style-label-medium-font-size)",
              color: "var(--sys-color-role-neutral-color-role-on-surface)"
            }}
          >
            {label}
            {props.required && <span style={{ color: "var(--sys-color-role-error-color-role-error-color)" }}> *</span>}
          </label>
        )}
        <input
          ref={ref}
          className={`flex h-10 w-full rounded-md px-3 py-2 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none transition-shadow ${className}`}
          style={{
            backgroundColor: "var(--sys-color-role-neutral-color-role-surface)",
            color: "var(--sys-color-role-neutral-color-role-on-surface)",
            borderColor: error ? "var(--sys-color-role-error-color-role-error-color)" : "var(--sys-color-role-input-border-border-default)",
            borderWidth: "1px",
            borderStyle: "solid",
            fontSize: "var(--sys-typography-body-style-body-large-font-size)"
          }}
          {...props}
        />
        {error && (
          <p 
            style={{ 
              color: "var(--sys-color-role-error-color-role-error-color)",
              fontSize: "var(--sys-typography-body-style-body-small-font-size)"
            }}
            className="mt-1"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
