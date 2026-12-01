import type { Metadata } from "next";
import { db } from "@/db";
import { healthArticles } from "@/db/schema";
import { ensureDatabaseSetup } from "@/db/init";
import { desc } from "drizzle-orm";
import { INITIAL_ARTICLES } from "@/db/seed-data";
import BlogHubClient from "@/components/BlogHubClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Health, Pain Relief & Dental Blog | Cure And Care Clinic Saharanpur",
  description:
    "Read evidence-based guides on Frozen Shoulder, Sciatica, Chiropractic Spine Decompression, Stroke Neuro-Rehab, Root Canal Therapy, and Dental Implants.",
};

export default async function BlogPage() {
  await ensureDatabaseSetup();
  const articles = process.env.DATABASE_URL
    ? await db.select().from(healthArticles).orderBy(desc(healthArticles.createdAt))
    : INITIAL_ARTICLES;

  return <BlogHubClient initialArticles={articles} />;
}
