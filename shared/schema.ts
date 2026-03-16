import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Provider referrals
export const referralSchema = z.object({
  providerName: z.string().min(2, "Name is required"),
  providerEmail: z.string().email("Valid email required"),
  providerPhone: z.string().min(7, "Phone is required"),
  practice: z.string().min(2, "Practice / organization is required"),
  specialty: z.string().optional(),
  patientName: z.string().min(2, "Patient name is required"),
  patientDob: z.string().optional(),
  diagnosis: z.string().min(2, "Diagnosis / reason for referral is required"),
  notes: z.string().optional(),
});

export type Referral = z.infer<typeof referralSchema> & { id: string; submittedAt: string };
