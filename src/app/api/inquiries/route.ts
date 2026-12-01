import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { ensureDatabaseSetup } from "@/db/init";

export async function POST(req: NextRequest) {
  try {
    await ensureDatabaseSetup();
    const body = await req.json();
    const { name, phone, serviceNeeded, message } = body;

    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: "Name, phone, and message are required." },
        { status: 400 }
      );
    }

    const result = await db
      .insert(inquiries)
      .values({
        name: name.trim(),
        phone: phone.trim(),
        serviceNeeded: serviceNeeded || "General Consultation",
        message: message.trim(),
      })
      .returning();

    return NextResponse.json({
      success: true,
      message: "Inquiry received. Our clinic team will call you shortly.",
      inquiry: result[0],
    });
  } catch (error) {
    console.error("POST /api/inquiries error:", error);
    return NextResponse.json({ error: "Failed to submit inquiry" }, { status: 500 });
  }
}
