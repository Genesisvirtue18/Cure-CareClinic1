import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { appointments } from "@/db/schema";
import { ensureDatabaseSetup } from "@/db/init";
import { eq, desc } from "drizzle-orm";

export interface AgentDraft {
  department?: string;
  doctor?: string;
  painArea?: string;
  appointmentDate?: string;
  timeSlot?: string;
  patientName?: string;
  phone?: string;
  awaitingField?: "department" | "date" | "time" | "name" | "phone" | "confirm";
}

function getUpcomingDates(count = 4): { label: string; iso: string }[] {
  const list: { label: string; iso: string }[] = [];
  const now = new Date();
  for (let i = 1; i <= count; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const iso = d.toISOString().split("T")[0];
    const dayLabel =
      i === 1
        ? `Tomorrow (${d.toLocaleDateString("en-US", { month: "short", day: "numeric" })})`
        : d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
    list.push({ label: dayLabel, iso });
  }
  return list;
}

function extractSymptomAndDepartment(text: string): {
  department?: string;
  doctor?: string;
  painArea?: string;
  clinicalNote?: string;
} {
  const t = text.toLowerCase();

  // Dental keywords
  if (
    /\b(dental|dentist|tooth|teeth|rct|root canal|cavity|cavities|implant|implants|gum|gums|scaling|whitening|crown|bridge|veneer|braces|aligner|aligners|wisdom tooth|molar|toothache)\b/.test(
      t
    )
  ) {
    let painArea = "Dental Consultation";
    if (t.includes("root canal") || t.includes("rct") || t.includes("toothache") || t.includes("molar")) {
      painArea = "Painless Root Canal / Toothache Relief";
    } else if (t.includes("implant")) {
      painArea = "Permanent Dental Implants";
    } else if (t.includes("scaling") || t.includes("whitening") || t.includes("cleaning") || t.includes("gum")) {
      painArea = "Ultrasonic Scaling & Tooth Whitening";
    } else if (t.includes("crown") || t.includes("bridge") || t.includes("veneer")) {
      painArea = "Zirconia Crowns & Veneers";
    } else if (t.includes("aligner") || (t.includes("braces") && !t.includes("knee") && !t.includes("orthopedic"))) {
      painArea = "Orthodontic Braces & Clear Aligners";
    }
    return {
      department: "dental",
      doctor: "Dr. Rishi Pundir (Dental Surgeon)",
      painArea,
      clinicalNote:
        "Dr. Rishi Pundir (14+ yrs experience) handles our Dental Care Wing with painless digital diagnostics and strict sterilization.",
    };
  }

  // Paralysis / Stroke Neuro Rehab
  if (/\b(stroke|paralysis|neuro|hemiplegia|bell'?s palsy|parkinson|gait|facial palsy)\b/.test(t)) {
    return {
      department: "paralysis_rehab",
      doctor: "Dr. Shrishti Pundir (Physiotherapy & Spine)",
      painArea: "Stroke & Paralysis Neuro-Rehabilitation",
      clinicalNote:
        "Dr. Shrishti Pundir leads our wheelchair-accessible Neuro-Rehabilitation bay with parallel-bar gait training and 1-on-1 motor recovery.",
    };
  }

  // Spine & Chiropractic
  if (
    /\b(chiro|chiropractic|spine|spinal|sciatica|disc|slip disc|lower back|lumbar|back pain|backache|decompression|scoliosis)\b/.test(
      t
    )
  ) {
    return {
      department: "chiropractic",
      doctor: "Dr. Shrishti Pundir (Physiotherapy & Spine)",
      painArea: t.includes("sciatica")
        ? "Sciatica & Nerve Decompression"
        : "Chiropractic Spine & Back Pain Care",
      clinicalNote:
        "Our specialized Chiropractic Tables and Motorized Decompression gently relieve pinched spinal nerves without surgery.",
    };
  }

  // General Physiotherapy (Shoulder, Neck, Knee, Foot, Sports, Electrotherapy, Orthopedic Braces)
  if (
    /\b(physio|physiotherapy|shoulder|frozen shoulder|rotator|neck|cervical|spondylosis|knee|arthritis|joint|foot|heel|ankle|plantar|sports|sprain|ift|tens|ultrasound|orthopedic brace)\b/.test(
      t
    )
  ) {
    let painArea = "Physiotherapy & Pain Relief";
    if (t.includes("shoulder")) painArea = "Frozen Shoulder & Rotator Cuff";
    else if (t.includes("neck") || t.includes("cervical")) painArea = "Cervical Spondylosis & Neck Stiffness";
    else if (t.includes("knee") || t.includes("arthritis")) painArea = "Knee Arthritis & Joint Rehab";
    else if (t.includes("foot") || t.includes("heel") || t.includes("ankle") || t.includes("plantar"))
      painArea = "Plantar Fasciitis & Ankle Rehab";
    else if (t.includes("sports") || t.includes("sprain")) painArea = "Sports Injury Rehabilitation";
    else if (t.includes("ift") || t.includes("ultrasound") || t.includes("tens"))
      painArea = "Electrotherapy (IFT / Ultrasound)";
    else if (t.includes("brace")) painArea = "Custom Orthopedic Brace Fitting";

    return {
      department: "physiotherapy",
      doctor: "Dr. Shrishti Pundir (Physiotherapy & Spine)",
      painArea,
      clinicalNote:
        "Dr. Shrishti Pundir provides personalized 1-on-1 manual mobilization, thermal ultrasound, and active rehabilitation.",
    };
  }

  return {};
}

function extractDateFromText(text: string): string | undefined {
  const t = text.toLowerCase();
  const now = new Date();

  // Direct ISO YYYY-MM-DD
  const isoMatch = text.match(/\b(202\d-\d{2}-\d{2})\b/);
  if (isoMatch) return isoMatch[1];

  if (/\bday after tomorrow\b/.test(t)) {
    const d = new Date(now);
    d.setDate(now.getDate() + 2);
    return d.toISOString().split("T")[0];
  }
  if (/\btomorrow\b/.test(t)) {
    const d = new Date(now);
    d.setDate(now.getDate() + 1);
    return d.toISOString().split("T")[0];
  }
  if (/\btoday\b/.test(t)) {
    return now.toISOString().split("T")[0];
  }

  // Match "Tomorrow (Oct 15)" or "Wed, Oct 16" style chip text
  const monthNames = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  const monthDayMatch = t.match(
    /\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s+(\d{1,2})\b/
  );
  if (monthDayMatch) {
    const mIdx = monthNames.indexOf(monthDayMatch[1].slice(0, 3));
    const dayNum = parseInt(monthDayMatch[2], 10);
    if (mIdx >= 0 && dayNum >= 1 && dayNum <= 31) {
      const year = now.getFullYear();
      const candidate = new Date(Date.UTC(year, mIdx, dayNum));
      return candidate.toISOString().split("T")[0];
    }
  }

  // Day of week
  const weekdays = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
  for (let w = 0; w < weekdays.length; w++) {
    if (new RegExp(`\\b${weekdays[w]}\\b`).test(t)) {
      const d = new Date(now);
      const diff = (w + 7 - now.getDay()) % 7 || 7;
      d.setDate(now.getDate() + diff);
      return d.toISOString().split("T")[0];
    }
  }

  return undefined;
}

function extractTimeSlot(text: string): string | undefined {
  const t = text.toLowerCase();
  const explicitMatch = text.match(/\b(0?[1-9]|1[0-2])(?::([0-5]\d))?\s*(am|pm|AM|PM)\b/);
  if (explicitMatch) {
    const hr = explicitMatch[1].padStart(2, "0");
    const min = explicitMatch[2] || "00";
    const mer = explicitMatch[3].toUpperCase();
    return `${hr}:${min} ${mer}`;
  }
  if (/\bmorning\b/.test(t)) return "10:30 AM";
  if (/\bafternoon\b/.test(t)) return "12:30 PM";
  if (/\bevening\b/.test(t)) return "05:00 PM";
  return undefined;
}

function extractPhone(text: string): string | undefined {
  const digitsOnly = text.replace(/[^\d]/g, "");
  // Handle +91XXXXXXXXXX or 10-digit mobile
  const match10 = text.match(/(?:\+?91[-\s]?)?([6-9]\d{9})\b/);
  if (match10) return match10[1];
  if (digitsOnly.length === 10) return digitsOnly;
  if (digitsOnly.length === 12 && digitsOnly.startsWith("91")) return digitsOnly.slice(2);
  return undefined;
}

export async function POST(req: NextRequest) {
  try {
    await ensureDatabaseSetup();
    const body = await req.json();
    const rawMessage: string = (body.message || "").trim();
    const currentDraft: AgentDraft = { ...(body.draft || {}) };
    const lower = rawMessage.toLowerCase();
    const upcomingDates = getUpcomingDates(4);

    // 1. Handle reset / book new
    if (/\b(reset|start over|clear|book another|new appointment)\b/.test(lower)) {
      return NextResponse.json({
        reply:
          "Sure! Let's start a fresh appointment booking. Which symptom or department can we help you with today?",
        draft: { awaitingField: "department" },
        quickReplies: [
          "Frozen Shoulder / Joint Pain",
          "Sciatica & Back Spine Care",
          "Dental RCT / Implants",
          "Stroke & Paralysis Rehab",
        ],
      });
    }

    // 2. Handle booking status tracking inside chat (e.g. "status CNC-1" or "track 9876543210")
    const cncMatch = rawMessage.match(/cnc-(\d+)/i);
    if (cncMatch || (/\b(track|status|check my booking)\b/.test(lower) && extractPhone(rawMessage))) {
      if (cncMatch) {
        const idNum = parseInt(cncMatch[1], 10);
        const found = await db.select().from(appointments).where(eq(appointments.id, idNum)).limit(1);
        if (found[0]) {
          const a = found[0];
          return NextResponse.json({
            reply: `Found your booking **#CNC-${a.id}**!\n• **Patient:** ${a.patientName}\n• **Doctor:** ${a.doctor}\n• **Schedule:** ${a.appointmentDate} at ${a.timeSlot}\n• **Status:** ${a.status.toUpperCase()}`,
            draft: currentDraft,
            quickReplies: ["Book Another Appointment", "Clinic Location & Hours"],
          });
        }
      }
      const trackPhone = extractPhone(rawMessage);
      if (trackPhone) {
        const list = await db
          .select()
          .from(appointments)
          .where(eq(appointments.phone, trackPhone))
          .orderBy(desc(appointments.createdAt))
          .limit(2);
        if (list.length > 0) {
          const a = list[0];
          return NextResponse.json({
            reply: `Found your latest booking **#CNC-${a.id}** for **${a.patientName}**:\n• **Doctor:** ${a.doctor}\n• **Date & Time:** ${a.appointmentDate} at ${a.timeSlot}\n• **Status:** ${a.status.toUpperCase()}`,
            draft: currentDraft,
            quickReplies: ["Book Another Appointment", "Clinic Location & Hours"],
          });
        }
      }
    }

    // 3. Handle clinic FAQ questions if not strictly answering name/phone
    if (
      currentDraft.awaitingField !== "name" &&
      /\b(where are you|address|location|direction|timings|hours|open|sunday|phone number|contact)\b/.test(lower) &&
      !extractDateFromText(rawMessage) &&
      !extractTimeSlot(rawMessage)
    ) {
      return NextResponse.json({
        reply:
          "📍 **Cure And Care Clinic** is located Opposite Asha Modern School (Gate No. 5), Chander Nagar / Rohit Vihar, **Delhi Road, Saharanpur (UP 247001)**.\n\n🕒 **Hours:** Mon–Sat: 9:00 AM – 8:00 PM | Sun: 10:00 AM – 2:00 PM\n📞 **Emergency / Desk:** +91 98370 66268\n\nWould you like me to reserve a priority slot for you right here?",
        draft: currentDraft,
        quickReplies: !currentDraft.department
          ? [
              "Physiotherapy & Spine",
              "Dental Care Wing",
              "Frozen Shoulder Relief",
              "Sciatica Decompression",
            ]
          : ["Continue My Booking"],
      });
    }

    // 4. Extract entities from current message
    const symptomInfo = extractSymptomAndDepartment(rawMessage);
    if (symptomInfo.department && (!currentDraft.department || currentDraft.awaitingField === "department")) {
      currentDraft.department = symptomInfo.department;
      currentDraft.doctor = symptomInfo.doctor;
      currentDraft.painArea = symptomInfo.painArea;
    }

    const parsedDate = extractDateFromText(rawMessage);
    if (parsedDate) {
      currentDraft.appointmentDate = parsedDate;
    }

    const parsedTime = extractTimeSlot(rawMessage);
    if (parsedTime) {
      currentDraft.timeSlot = parsedTime;
    }

    const parsedPhone = extractPhone(rawMessage);
    if (parsedPhone) {
      currentDraft.phone = parsedPhone;
    }

    // Extract name when awaitingField === 'name' or explicit "my name is ..." / "for ..."
    const explicitNameMatch = rawMessage.match(
      /(?:my name is|i am|i'm|patient name is|name[:\s]+)\s*([A-Za-z][A-Za-z\s.]{1,40}?)(?=\s*(?:,|\band\b|\bphone\b|\bmobile\b|\d|$))/i
    );
    if (explicitNameMatch) {
      currentDraft.patientName = explicitNameMatch[1].trim();
    } else if (
      currentDraft.awaitingField === "name" &&
      rawMessage.length >= 2 &&
      rawMessage.length <= 50 &&
      !/^\d+$/.test(rawMessage) &&
      !parsedDate &&
      !parsedTime
    ) {
      // Clean out any trailing phone digits if user typed "Sunita Devi 9876543210"
      const cleanedName = rawMessage.replace(/(?:\+?91[-\s]?)?[6-9]\d{9}/g, "").replace(/[,-]/g, "").trim();
      if (cleanedName.length >= 2) {
        currentDraft.patientName = cleanedName;
      }
    }

    // 5. Check if user is confirming a complete draft!
    const isComplete = Boolean(
      currentDraft.department &&
        currentDraft.appointmentDate &&
        currentDraft.timeSlot &&
        currentDraft.patientName &&
        currentDraft.phone
    );

    const userConfirmed =
      body.confirmNow === true ||
      (isComplete &&
        currentDraft.awaitingField === "confirm" &&
        /\b(yes|confirm|book|sure|ok|okay|proceed|done|confirm booking)\b/.test(lower));

    if (isComplete && userConfirmed) {
      const inserted = await db
        .insert(appointments)
        .values({
          patientName: currentDraft.patientName!,
          phone: currentDraft.phone!,
          email: null,
          age: null,
          department: currentDraft.department!,
          doctor: currentDraft.doctor || "Dr. Shrishti Pundir (Physiotherapy & Spine)",
          appointmentDate: currentDraft.appointmentDate!,
          timeSlot: currentDraft.timeSlot!,
          painArea: currentDraft.painArea || "Clinic Consultation",
          notes: "Booked via Cure & Care AI Receptionist",
          status: "confirmed",
        })
        .returning();

      const booked = inserted[0];
      return NextResponse.json({
        reply: `🎉 **Appointment Confirmed!** Your booking reference is **#CNC-${booked.id}**.\n\nWe look forward to welcoming **${booked.patientName}** on **${booked.appointmentDate}** at **${booked.timeSlot}** with **${booked.doctor}**.`,
        draft: {},
        bookedAppointment: booked,
        quickReplies: ["Book Another Appointment", "Clinic Location & Hours"],
      });
    }

    // 6. Determine the next missing slot in the conversational flow
    if (!currentDraft.department) {
      currentDraft.awaitingField = "department";
      return NextResponse.json({
        reply:
          "Hello! I'm **Aria**, your Cure & Care AI Assistant. Tell me what pain or dental concern you're experiencing—or pick a department below to book in under 30 seconds:",
        draft: currentDraft,
        quickReplies: [
          "Frozen Shoulder / Joint Pain",
          "Sciatica & Chiropractic Spine",
          "Dental RCT / Implants",
          "Stroke & Paralysis Rehab",
        ],
      });
    }

    if (!currentDraft.appointmentDate) {
      currentDraft.awaitingField = "date";
      const notePrefix = symptomInfo.clinicalNote ? `${symptomInfo.clinicalNote}\n\n` : "";
      return NextResponse.json({
        reply: `${notePrefix}Great—I've selected **${currentDraft.painArea || currentDraft.department}** with **${currentDraft.doctor}**.\n\n📅 Which **date** would you prefer for your visit?`,
        draft: currentDraft,
        quickReplies: upcomingDates.map((d) => d.label),
      });
    }

    if (!currentDraft.timeSlot) {
      currentDraft.awaitingField = "time";
      return NextResponse.json({
        reply: `Got it—scheduled for **${currentDraft.appointmentDate}**.\n\n⏰ Which **time slot** suits you best?`,
        draft: currentDraft,
        quickReplies: [
          "09:30 AM",
          "10:30 AM",
          "11:30 AM",
          "04:00 PM",
          "05:00 PM",
          "06:30 PM",
        ],
      });
    }

    if (!currentDraft.patientName) {
      currentDraft.awaitingField = "name";
      return NextResponse.json({
        reply: `Perfect (**${currentDraft.appointmentDate}** at **${currentDraft.timeSlot}**).\n\n👤 Please share the **Patient's Full Name**:`,
        draft: currentDraft,
        quickReplies: [],
      });
    }

    if (!currentDraft.phone) {
      currentDraft.awaitingField = "phone";
      return NextResponse.json({
        reply: `Thank you, **${currentDraft.patientName}**! 📱 Lastly, please enter your **10-digit mobile number** so our clinic desk can confirm your slot:`,
        draft: currentDraft,
        quickReplies: [],
      });
    }

    // All slots gathered -> ask for final confirmation!
    currentDraft.awaitingField = "confirm";
    return NextResponse.json({
      reply: `Please review your appointment summary:\n• **Patient:** ${currentDraft.patientName} (${currentDraft.phone})\n• **Treatment:** ${currentDraft.painArea}\n• **Doctor:** ${currentDraft.doctor}\n• **Slot:** ${currentDraft.appointmentDate} at ${currentDraft.timeSlot}\n\nShall I confirm and reserve this slot now?`,
      draft: currentDraft,
      readyToConfirm: true,
      quickReplies: ["Confirm Booking", "Change Date", "Start Over"],
    });
  } catch (error) {
    console.error("POST /api/ai-agent error:", error);
    return NextResponse.json(
      { error: "AI Assistant encountered an error. Please try again." },
      { status: 500 }
    );
  }
}
