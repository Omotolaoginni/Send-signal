import React from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { Table, TableBody, TableTd, TableTh, TableHeader, TableTr } from "@/components/ui/Table";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const dynamic = 'force-dynamic';

export default async function LeadsPage() {
  const leads = await prisma.lead.findMany({
    orderBy: { created_at: "desc" },
    take: 100
  });

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex justify-between items-center w-full">
        <h1 style={{ fontSize: "var(--sys-typography-headline-style-headline-medium-font-size)", fontWeight: "bold" }}>Leads</h1>
        <div className="flex gap-4">
          <Button variant="outline">Export CSV</Button>
          <Button variant="primary">Import Leads</Button>
        </div>
      </div>

      {leads.length === 0 ? (
        <EmptyState 
          title="No leads yet"
          description="You haven't imported any leads into the system. Start by uploading a CSV."
          actionLabel="Import CSV"
          onAction={() => {}} 
        />
      ) : (
        <Table>
          <TableHeader>
            <tr>
              <TableTh>Name</TableTh>
              <TableTh>Phone</TableTh>
              <TableTh>Source</TableTh>
              <TableTh>Status</TableTh>
              <TableTh>Added</TableTh>
            </tr>
          </TableHeader>
          <TableBody>
            {leads.map(lead => (
              <TableTr key={lead.id}>
                <TableTd>{lead.first_name} {lead.last_name}</TableTd>
                <TableTd>{lead.phone_number}</TableTd>
                <TableTd>{lead.source || "Manual"}</TableTd>
                <TableTd>
                  <Badge variant={lead.status === "NEW" ? "info" : lead.status === "UNSUBSCRIBED" ? "error" : "success"}>
                    {lead.status}
                  </Badge>
                </TableTd>
                <TableTd>{lead.created_at.toLocaleDateString()}</TableTd>
              </TableTr>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
