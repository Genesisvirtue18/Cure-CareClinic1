import { pgTable, serial, text, varchar, timestamp, integer, boolean } from "drizzle-orm/pg-core";

export const appointments = pgTable("appointments", {
  id: serial("id").primaryKey(),
  patientName: varchar("patient_name", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 50 }).notNull(),
  email: varchar("email", { length: 255 }),
  age: integer("age"),
  department: varchar("department", { length: 100 }).notNull(), // 'physiotherapy', 'dental', 'chiropractic', 'paralysis_rehab'
  doctor: varchar("doctor", { length: 150 }).notNull(),
  appointmentDate: varchar("appointment_date", { length: 50 }).notNull(),
  timeSlot: varchar("time_slot", { length: 50 }).notNull(),
  painArea: varchar("pain_area", { length: 100 }),
  notes: text("notes"),
  status: varchar("status", { length: 50 }).default("confirmed").notNull(), // confirmed, pending, completed, cancelled
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 50 }).notNull(),
  serviceNeeded: varchar("service_needed", { length: 150 }),
  message: text("message").notNull(),
  status: varchar("status", { length: 50 }).default("new").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  author: varchar("author", { length: 255 }).notNull(),
  rating: integer("rating").default(5).notNull(),
  conditionTreated: varchar("condition_treated", { length: 150 }).notNull(),
  reviewDate: varchar("review_date", { length: 100 }).notNull(),
  reviewText: text("review_text").notNull(),
  verified: boolean("verified").default(true).notNull(),
  avatarUrl: text("avatar_url"),
  source: varchar("source", { length: 50 }).default("Google Review").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const healthArticles = pgTable("health_articles", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  title: varchar("title", { length: 300 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  summary: text("summary").notNull(),
  content: text("content").notNull(),
  readTime: varchar("read_time", { length: 50 }).notNull(),
  publishedDate: varchar("published_date", { length: 100 }).notNull(),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Appointment = typeof appointments.$inferSelect;
export type NewAppointment = typeof appointments.$inferInsert;
export type Inquiry = typeof inquiries.$inferSelect;
export type Review = typeof reviews.$inferSelect;
export type HealthArticle = typeof healthArticles.$inferSelect;
