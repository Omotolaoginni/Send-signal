import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { userId, templateId, accountId, name, description, leadIds } = data;

    if (!userId || !templateId || !name || !leadIds || !leadIds.length) {
      return NextResponse.json({ error: "Validation failed: missing required fields or zero recipients" }, { status: 400 });
    }

    // Creating campaign safely as part of a transaction to ensure idempotency setup
    const campaign = await prisma.$transaction(async (tx) => {
      // 1. Create campaign
      const c = await tx.campaign.create({
        data: {
          user_id: userId,
          whatsapp_account_id: accountId,
          template_id: templateId,
          name,
          description,
          status: "DRAFT",
          total_recipients: leadIds.length,
        }
      });

      // 2. Insert campaign_leads (idempotency setup)
      const leadConnections = leadIds.map((id: string) => ({
        campaign_id: c.id,
        lead_id: id,
        status: "QUEUED",
      }));

      await tx.campaignLead.createMany({
        data: leadConnections,
        skipDuplicates: true, // Safeguard based on composite unique constraint
      });

      // 3. Activity Log
      await tx.activityLog.create({
        data: {
          user_id: userId,
          campaign_id: c.id,
          event_type: "CAMPAIGN_CREATED",
          description: `Campaign ${name} created with ${leadIds.length} recipients`,
        }
      });

      return c;
    });

    return NextResponse.json({ message: "Campaign created successfully", campaign });

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
