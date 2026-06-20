import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

type LeadPayload = {
  name: string;
  phone: string;
  email?: string;
  country: string;
  visaType: string;
  message?: string;
};

export async function POST(req: NextRequest) {
  let body: LeadPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.name || !body.phone || !body.country || !body.visaType) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const timestamp = new Date().toISOString();
  const lead = { ...body, timestamp };

  // Forward to a Zapier/Make/Google Apps Script webhook, which can
  // simultaneously log to Google Sheets and send an email/WhatsApp alert.
  // Set LEAD_WEBHOOK_URL in your environment (Vercel project settings).
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;

  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
    } catch (err) {
      console.error("Lead webhook failed", err);
    }
  } else {
    // No webhook configured yet — log to server console so the lead isn't lost.
    console.log("New lead (configure LEAD_WEBHOOK_URL to forward this):", lead);
  }

  return NextResponse.json({ ok: true });
}
