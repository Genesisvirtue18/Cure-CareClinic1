import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { healthArticles } from "@/db/schema";
import { ensureDatabaseSetup } from "@/db/init";
import { eq, ne, desc } from "drizzle-orm";
import BlogPostClient from "@/components/BlogPostClient";
import { INITIAL_ARTICLES } from "@/db/seed-data";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  await ensureDatabaseSetup();
  const { slug } = await params;
  if (!process.env.DATABASE_URL) {
    const article = INITIAL_ARTICLES.find((item) => item.slug === slug);
    return article ? { title: `${article.title} | Cure And Care Clinic Blog`, description: article.summary } : { title: "Article Not Found | Cure And Care Clinic" };
  }
  const rows = await db
    .select()
    .from(healthArticles)
    .where(eq(healthArticles.slug, slug))
    .limit(1);

  const article = rows[0];
  if (!article) {
    return { title: "Article Not Found | Cure And Care Clinic" };
  }

  return {
    title: `${article.title} | Cure And Care Clinic Blog`,
    description: article.summary,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await ensureDatabaseSetup();
  const { slug } = await params;

  if (!process.env.DATABASE_URL) {
    const article = INITIAL_ARTICLES.find((item) => item.slug === slug);
    if (!article) notFound();
    return <BlogPostClient article={article} relatedArticles={INITIAL_ARTICLES.filter((item) => item.slug !== slug).slice(0, 4)} />;
  }

  const rows = await db
    .select()
    .from(healthArticles)
    .where(eq(healthArticles.slug, slug))
    .limit(1);

  const article = rows[0];
  if (!article) {
    notFound();
  }

  const related = await db
    .select()
    .from(healthArticles)
    .where(ne(healthArticles.slug, slug))
    .orderBy(desc(healthArticles.createdAt))
    .limit(4);

  return <BlogPostClient article={article} relatedArticles={related} />;
}
