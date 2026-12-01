import { db } from "./index";
import { sql } from "drizzle-orm";
import { INITIAL_REVIEWS, INITIAL_ARTICLES } from "./seed-data";

let initialized = false;

export async function ensureDatabaseSetup() {
  // Public pages can run from bundled seed data without a local PostgreSQL instance.
  if (!process.env.DATABASE_URL) return;
  if (initialized) return;

  try {
    // Create appointments table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS appointments (
        id SERIAL PRIMARY KEY,
        patient_name VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        email VARCHAR(255),
        age INTEGER,
        department VARCHAR(100) NOT NULL,
        doctor VARCHAR(150) NOT NULL,
        appointment_date VARCHAR(50) NOT NULL,
        time_slot VARCHAR(50) NOT NULL,
        pain_area VARCHAR(100),
        notes TEXT,
        status VARCHAR(50) DEFAULT 'confirmed' NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
      );
    `);

    // Create inquiries table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS inquiries (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        service_needed VARCHAR(150),
        message TEXT NOT NULL,
        status VARCHAR(50) DEFAULT 'new' NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
      );
    `);

    // Create reviews table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS reviews (
        id SERIAL PRIMARY KEY,
        author VARCHAR(255) NOT NULL,
        rating INTEGER DEFAULT 5 NOT NULL,
        condition_treated VARCHAR(150) NOT NULL,
        review_date VARCHAR(100) NOT NULL,
        review_text TEXT NOT NULL,
        verified BOOLEAN DEFAULT TRUE NOT NULL,
        avatar_url TEXT,
        source VARCHAR(50) DEFAULT 'Google Review' NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
      );
    `);

    // Create health_articles table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS health_articles (
        id SERIAL PRIMARY KEY,
        slug VARCHAR(200) UNIQUE NOT NULL,
        title VARCHAR(300) NOT NULL,
        category VARCHAR(100) NOT NULL,
        summary TEXT NOT NULL,
        content TEXT NOT NULL,
        read_time VARCHAR(50) NOT NULL,
        published_date VARCHAR(100) NOT NULL,
        image_url TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
      );
    `);

    // Seed reviews if empty
    const reviewCountResult = await db.execute(sql`SELECT count(*)::int as count FROM reviews`);
    const count = Number(reviewCountResult.rows[0]?.count ?? 0);
    if (count === 0) {
      for (const r of INITIAL_REVIEWS) {
        await db.execute(sql`
          INSERT INTO reviews (author, rating, condition_treated, review_date, review_text, verified, avatar_url, source)
          VALUES (${r.author}, ${r.rating}, ${r.conditionTreated}, ${r.reviewDate}, ${r.reviewText}, ${r.verified}, ${r.avatarUrl}, ${r.source})
        `);
      }
    }

    // Ensure all initial articles are seeded
    const articleCountResult = await db.execute(sql`SELECT count(*)::int as count FROM health_articles`);
    const artCount = Number(articleCountResult.rows[0]?.count ?? 0);
    if (artCount < INITIAL_ARTICLES.length) {
      for (const a of INITIAL_ARTICLES) {
        await db.execute(sql`
          INSERT INTO health_articles (slug, title, category, summary, content, read_time, published_date, image_url)
          VALUES (${a.slug}, ${a.title}, ${a.category}, ${a.summary}, ${a.content}, ${a.readTime}, ${a.publishedDate}, ${a.imageUrl})
          ON CONFLICT (slug) DO NOTHING
        `);
      }
    }

    initialized = true;
  } catch (err) {
    console.error("Database setup error:", err);
  }
}
