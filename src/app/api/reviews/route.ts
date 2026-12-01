import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { reviews } from "@/db/schema";
import { ensureDatabaseSetup } from "@/db/init";
import { desc } from "drizzle-orm";
import { INITIAL_REVIEWS } from "@/db/seed-data";

export async function GET() {
  try {
    if (!process.env.DATABASE_URL) return NextResponse.json({ reviews: INITIAL_REVIEWS });
    await ensureDatabaseSetup();
    const allReviews = await db
      .select()
      .from(reviews)
      .orderBy(desc(reviews.createdAt));

    return NextResponse.json({ reviews: allReviews });
  } catch (error) {
    console.error("GET /api/reviews error:", error);
    return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDatabaseSetup();
    const body = await req.json();
    const { author, rating, conditionTreated, reviewText } = body;

    if (!author || !reviewText || !conditionTreated) {
      return NextResponse.json(
        { error: "Author name, condition treated, and review message are required." },
        { status: 400 }
      );
    }

    const today = new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    const newReview = await db
      .insert(reviews)
      .values({
        author: author.trim(),
        rating: typeof rating === "number" ? Math.min(5, Math.max(1, rating)) : 5,
        conditionTreated: conditionTreated.trim(),
        reviewDate: today,
        reviewText: reviewText.trim(),
        verified: true,
        source: "Patient Feedback",
      })
      .returning();

    return NextResponse.json({
      success: true,
      message: "Thank you for your valuable feedback!",
      review: newReview[0],
    });
  } catch (error) {
    console.error("POST /api/reviews error:", error);
    return NextResponse.json({ error: "Failed to post review" }, { status: 500 });
  }
}
