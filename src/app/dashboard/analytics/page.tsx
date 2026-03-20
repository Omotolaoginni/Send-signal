import React from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { Table, TableBody, TableTd, TableTh, TableHeader, TableTr } from "@/components/ui/Table";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const dynamic = 'force-dynamic';

export default async function AnalyticsPage() {
  const snapshots = await prisma.analyticsSnapshot.findMany({
    include: { campaign: true },
    orderBy: { snapshot_date: "desc" },
    take: 50,
  });

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex flex-col gap-2">
        <h1 style={{ fontSize: "var(--sys-typography-headline-style-headline-medium-font-size)", fontWeight: "bold" }}>Analytics</h1>
        <p style={{ color: "var(--sys-color-role-neutral-color-role-on-surface-variant)" }}>
          View performance snapshots for your campaigns.
        </p>
      </div>

      {snapshots.length === 0 ? (
        <EmptyState 
          title="No analytics generated"
          description="Analytics snapshots are generated automatically as your campaigns progress."
        />
      ) : (
        <Table>
          <TableHeader>
            <tr>
              <TableTh>Date</TableTh>
              <TableTh>Campaign</TableTh>
              <TableTh>Recipients</TableTh>
              <TableTh>Sent</TableTh>
              <TableTh>Delivered</TableTh>
              <TableTh>Read</TableTh>
              <TableTh>Replied</TableTh>
              <TableTh>Failed</TableTh>
            </tr>
          </TableHeader>
          <TableBody>
            {snapshots.map(s => (
              <TableTr key={s.id}>
                <TableTd className="font-medium">{s.snapshot_date.toLocaleDateString()}</TableTd>
                <TableTd>{s.campaign.name}</TableTd>
                <TableTd>{s.total_recipients}</TableTd>
                <TableTd style={{ color: "var(--sys-color-role-primary-color-role-primary-color)" }}>{s.total_sent}</TableTd>
                <TableTd style={{ color: "var(--sys-color-role-success-color-role-success-color)" }}>{s.total_delivered}</TableTd>
                <TableTd>{s.total_read}</TableTd>
                <TableTd>{s.total_replied}</TableTd>
                <TableTd style={{ color: "var(--sys-color-role-error-color-role-error-color)" }}>{s.total_failed}</TableTd>
              </TableTr>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
