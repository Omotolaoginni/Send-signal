import React from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { Table, TableBody, TableTd, TableTh, TableHeader, TableTr } from "@/components/ui/Table";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const dynamic = 'force-dynamic';

export default async function TemplatesPage() {
  const templates = await prisma.template.findMany({
    orderBy: { created_at: "desc" },
  });

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex justify-between items-center w-full">
        <h1 style={{ fontSize: "var(--sys-typography-headline-style-headline-medium-font-size)", fontWeight: "bold" }}>Templates</h1>
        <Button variant="primary">Create Template</Button>
      </div>

      {templates.length === 0 ? (
        <EmptyState 
          title="No templates yet"
          description="Create reusable message templates with placeholders for your campaigns."
          actionLabel="Create Template"
          onAction={() => {}} 
        />
      ) : (
        <Table>
          <TableHeader>
            <tr>
              <TableTh>Name</TableTh>
              <TableTh>Message Preview</TableTh>
              <TableTh>Status</TableTh>
              <TableTh>Version</TableTh>
              <TableTh>Actions</TableTh>
            </tr>
          </TableHeader>
          <TableBody>
            {templates.map(t => (
              <TableTr key={t.id}>
                <TableTd className="font-medium">{t.name}</TableTd>
                <TableTd className="truncate max-w-md">{t.body}</TableTd>
                <TableTd>
                  {t.is_archived ? <Badge variant="error">Archived</Badge> : <Badge variant="success">Active</Badge>}
                </TableTd>
                <TableTd>v{t.version}</TableTd>
                <TableTd>
                  <Button size="sm" variant="outline">Edit</Button>
                </TableTd>
              </TableTr>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
