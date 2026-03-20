import React from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { Table, TableBody, TableTd, TableTh, TableHeader, TableTr } from "@/components/ui/Table";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const dynamic = 'force-dynamic';

export default async function MessagesPage() {
  const messages = await prisma.message.findMany({
    include: { lead: true, campaign: true },
    orderBy: { created_at: "desc" },
    take: 100,
  });

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex justify-between items-center w-full">
        <h1 style={{ fontSize: "var(--sys-typography-headline-style-headline-medium-font-size)", fontWeight: "bold" }}>Inbox & Logs</h1>
      </div>

      {messages.length === 0 ? (
        <EmptyState 
          title="No messages yet"
          description="Your message history will appear here once campaigns start sending."
        />
      ) : (
        <Table>
          <TableHeader>
            <tr>
              <TableTh>Direction</TableTh>
              <TableTh>Lead</TableTh>
              <TableTh>Campaign</TableTh>
              <TableTh>Status</TableTh>
              <TableTh>Sent At</TableTh>
            </tr>
          </TableHeader>
          <TableBody>
            {messages.map(m => (
              <TableTr key={m.id}>
                <TableTd>
                  <Badge variant={m.direction === "INBOUND" ? "info" : "neutral"}>{m.direction}</Badge>
                </TableTd>
                <TableTd className="font-medium">{m.lead?.first_name} {m.lead?.last_name} ({m.lead?.phone_number})</TableTd>
                <TableTd>{m.campaign?.name || "Manual"}</TableTd>
                <TableTd>
                  <Badge 
                    variant={
                      m.status === "DELIVERED" || m.status === "READ" ? "success" : 
                      m.status === "FAILED" ? "error" : 
                      m.status === "SENT" ? "primary" : "warning"
                    }
                  >
                    {m.status}
                  </Badge>
                </TableTd>
                <TableTd>{m.sent_at ? m.sent_at.toLocaleString() : "Pending"}</TableTd>
              </TableTr>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
