import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function normalizePhoneE164(phone: string): string {
  // Very basic normalization for demonstration
  // In a real app we'd use libphonenumber-js
  const digits = phone.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) return digits;
  if (digits.startsWith("0")) return `+44${digits.slice(1)}`; // Assuming UK for example
  return `+${digits}`;
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { rows, userId } = data; // Expected { phone, firstName, lastName }[]

    if (!rows || !Array.isArray(rows)) {
      return NextResponse.json({ error: "Invalid rows format" }, { status: 400 });
    }

    if (!userId) {
      return NextResponse.json({ error: "Missing user ID" }, { status: 401 });
    }

    const createdLeads = [];
    const errors = [];

    for (const row of rows) {
      if (!row.phone) {
        errors.push({ row, error: "Missing phone number" });
        continue;
      }

      const e164 = normalizePhoneE164(row.phone);
      
      try {
        const lead = await prisma.lead.upsert({
          where: {
            user_id_phone_number: { user_id: userId, phone_number: e164 }
          },
          update: {
            first_name: row.firstName || undefined,
            last_name: row.lastName || undefined,
          },
          create: {
            user_id: userId,
            phone_number: e164,
            first_name: row.firstName,
            last_name: row.lastName,
            source: "CSV Import",
          }
        });

        // Also create activity log
        await prisma.activityLog.create({
          data: {
            user_id: userId,
            lead_id: lead.id,
            event_type: "LEAD_IMPORTED",
            description: `Lead imported via CSV with phone ${e164}`,
          }
        });

        createdLeads.push(lead);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Unknown error";
        errors.push({ row, error: message });
      }
    }

    return NextResponse.json({
      message: "Import finished",
      successCount: createdLeads.length,
      errorCount: errors.length,
      errors
    });

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
