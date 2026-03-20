import React from "react";


export function Table({ children, className = "", ...props }: React.TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="w-full overflow-auto">
      <table
        className={`w-full text-left border-collapse ${className}`}
        style={{
          backgroundColor: "var(--sys-color-role-neutral-color-role-surface)",
          color: "var(--sys-color-role-neutral-color-role-on-surface)",
        }}
        {...props}
      >
        {children}
      </table>
    </div>
  );
}

export function TableHeader({ children, className = "", ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead
      className={`border-b ${className}`}
      style={{
        borderColor: "var(--sys-color-role-input-border-border-default)",
        backgroundColor: "var(--sys-color-role-neutral-color-role-surface-container-l2)",
      }}
      {...props}
    >
      {children}
    </thead>
  );
}

export function TableBody({ children, className = "", ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={className} {...props}>{children}</tbody>;
}

export function TableTr({ children, className = "", ...props }: React.HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={`border-b transition-colors hover:bg-black/5 ${className}`}
      style={{ borderColor: "var(--sys-color-role-input-border-border-subtle)" }}
      {...props}
    >
      {children}
    </tr>
  );
}

export function TableTh({ children, className = "", ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={`px-4 py-3 align-middle font-medium ${className}`}
      style={{
        fontSize: "var(--sys-typography-label-style-label-small-font-size)",
        color: "var(--sys-color-role-neutral-color-role-on-surface-variant)",
      }}
      {...props}
    >
      {children}
    </th>
  );
}

export function TableTd({ children, className = "", ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td
      className={`px-4 py-3 align-middle ${className}`}
      style={{ fontSize: "var(--sys-typography-body-style-body-medium-font-size)" }}
      {...props}
    >
      {children}
    </td>
  );
}
