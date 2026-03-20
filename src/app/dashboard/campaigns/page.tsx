import React from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { Table, TableBody, TableTd, TableTh, TableHeader, TableTr } from "@/components/ui/Table";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const dynamic = 'force-dynamic';

export default async function CampaignsPage() {
  const campaigns = await prisma.campaign.findMany({
    orderBy: { created_at: "desc" },
    take: 50
  });

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex justify-between items-center w-full">
        <h1 style={{ fontSize: "var(--sys-typography-headline-style-headline-medium-font-size)", fontWeight: "bold" }}>Campaigns</h1>
        <Button variant="primary">New Campaign</Button>
      </div>

      {campaigns.length === 0 ? (
        <EmptyState 
          title="No campaigns yet"
          description="Create your first campaign to start sending personalized WhatsApp messages."
          actionLabel="Create Campaign"
          onAction={() => {}} 
        />
      ) : (
        <Table>
          <TableHeader>
            <tr>
              <TableTh>Campaign</TableTh>
              <TableTh>Status</TableTh>
              <TableTh>Recipients</TableTh>
              <TableTh>Sent</TableTh>
              <TableTh>Delivered</TableTh>
              <TableTh>Created Date</TableTh>
            </tr>
          </TableHeader>
          <TableBody>
            {campaigns.map(c => (
              <TableTr key={c.id}>
                <TableTd className="font-medium">{c.name}</TableTd>
                <TableTd>
                  <Badge variant={c.status === "RUNNING" ? "primary" : c.status === "COMPLETED" ? "success" : c.status === "FAILED" ? "error" : "neutral"}>
                    {c.status}
                  </Badge>
                </TableTd>
                <TableTd>{c.total_recipients}</TableTd>
                <TableTd>{c.total_sent}</TableTd>
                <TableTd>{c.total_delivered}</TableTd>
                <TableTd>{c.created_at.toLocaleDateString()}</TableTd>
              </TableTr>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
