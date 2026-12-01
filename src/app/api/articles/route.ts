import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { healthArticles } from "@/db/schema";
import { ensureDatabaseSetup } from "@/db/init";
import { eq, desc } from "drizzle-orm";
import { INITIAL_ARTICLES } from "@/db/seed-data";

export async function GET(req: NextRequest) {
  try {
    if (!process.env.DATABASE_URL) {
      const slug = req.nextUrl.searchParams.get("slug");
      const category = req.nextUrl.searchParams.get("category");
      const q = req.nextUrl.searchParams.get("q")?.trim().toLowerCase();
      let articles = INITIAL_ARTICLES;
      if (slug) return NextResponse.json({ article: articles.find((article) => article.slug === slug) ?? null });
      if (category && category !== "All") articles = articles.filter((article) => article.category.toLowerCase() === category.toLowerCase());
      if (q) articles = articles.filter((article) => `${article.title} ${article.summary} ${article.category} ${article.content}`.toLowerCase().includes(q));
      return NextResponse.json({ articles });
    }
    await ensureDatabaseSetup();
    const slug = req.nextUrl.searchParams.get("slug");
    const category = req.nextUrl.searchParams.get("category");
    const q = req.nextUrl.searchParams.get("q")?.trim().toLowerCase();

    if (slug) {
      const article = await db
        .select()
        .from(healthArticles)
        .where(eq(healthArticles.slug, slug))
        .limit(1);
      return NextResponse.json({ article: article[0] || null });
    }

    let all = await db
      .select()
      .from(healthArticles)
      .orderBy(desc(healthArticles.createdAt));

    if (category && category !== "All") {
      all = all.filter((a) => a.category.toLowerCase() === category.toLowerCase());
    }

    if (q) {
      all = all.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          a.content.toLowerCase().includes(q)
      );
    }

    return NextResponse.json({ articles: all });
  } catch (error) {
    console.error("GET /api/articles error:", error);
    return NextResponse.json({ error: "Failed to fetch articles" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDatabaseSetup();
    const body = await req.json();
    const { title, category, summary, content, imageUrl, readTime } = body;

    if (!title || !category || !summary || !content) {
      return NextResponse.json(
        { error: "Title, category, summary, and article content are required." },
        { status: 400 }
      );
    }

    const baseSlug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 120);
    const uniqueSlug = `${baseSlug}-${Date.now().toString().slice(-5)}`;

    const wordCount = content.trim().split(/\s+/).length;
    const computedReadTime =
      readTime?.trim() || `${Math.max(2, Math.ceil(wordCount / 180))} min read`;

    const publishedDate = new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    const inserted = await db
      .insert(healthArticles)
      .values({
        slug: uniqueSlug,
        title: title.trim(),
        category: category.trim(),
        summary: summary.trim(),
        content: content.trim(),
        readTime: computedReadTime,
        publishedDate,
        imageUrl:
          imageUrl?.trim() ||
          "https://images.pexels.com/photos/20860622/pexels-photo-20860622.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      })
      .returning();

    return NextResponse.json({
      success: true,
      message: "Health article published successfully!",
      article: inserted[0],
    });
  } catch (error) {
    console.error("POST /api/articles error:", error);
    return NextResponse.json({ error: "Failed to publish article" }, { status: 500 });
  }
}
