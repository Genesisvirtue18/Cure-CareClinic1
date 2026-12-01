import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { appointments } from "@/db/schema";
import { ensureDatabaseSetup } from "@/db/init";
import { eq, desc, or } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    await ensureDatabaseSetup();
    const searchParams = req.nextUrl.searchParams;
    const phone = searchParams.get("phone");
    const id = searchParams.get("id");

    if (id) {
      const apt = await db
        .select()
        .from(appointments)
        .where(eq(appointments.id, parseInt(id, 10)))
        .limit(1);
      return NextResponse.json({ appointment: apt[0] || null });
    }

    if (phone) {
      const list = await db
        .select()
        .from(appointments)
        .where(eq(appointments.phone, phone.trim()))
        .orderBy(desc(appointments.createdAt));
      return NextResponse.json({ appointments: list });
    }

    // Return latest 20 appointments
    const recent = await db
      .select()
      .from(appointments)
      .orderBy(desc(appointments.createdAt))
      .limit(20);

    return NextResponse.json({ appointments: recent });
  } catch (error) {
    console.error("GET /api/appointments error:", error);
    return NextResponse.json({ error: "Failed to fetch appointments" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDatabaseSetup();
    const body = await req.json();

    const {
      patientName,
      phone,
      email,
      age,
      department,
      doctor,
      appointmentDate,
      timeSlot,
      painArea,
      notes,
    } = body;

    if (!patientName || !phone || !department || !appointmentDate || !timeSlot) {
      return NextResponse.json(
        { error: "Please fill in all required fields (Name, Phone, Department, Date, Time)" },
        { status: 400 }
      );
    }

    const inserted = await db
      .insert(appointments)
      .values({
        patientName: patientName.trim(),
        phone: phone.trim(),
        email: email ? email.trim() : null,
        age: age ? parseInt(age, 10) : null,
        department,
        doctor: doctor || "Dr. Shrishti Pundir (Physiotherapy & Spine)",
        appointmentDate,
        timeSlot,
        painArea: painArea || null,
        notes: notes || null,
        status: "confirmed",
      })
      .returning();

    return NextResponse.json({
      success: true,
      message: "Appointment confirmed successfully!",
      appointment: inserted[0],
    });
  } catch (error) {
    console.error("POST /api/appointments error:", error);
    return NextResponse.json({ error: "Failed to book appointment" }, { status: 500 });
  }
}
