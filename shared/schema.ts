import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  memberNumber: text("member_number").notNull(),
  totalSavings: integer("total_savings").default(0),
  targetAmount: integer("target_amount").default(25000000),
});

export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  amount: integer("amount").notNull(),
  uniqueCode: integer("unique_code").notNull(),
  totalTransfer: integer("total_transfer").notNull(),
  status: text("status").notNull().default("pending"), // pending, verified, rejected
  receiptUrl: text("receipt_url"),
  createdAt: timestamp("created_at").default(sql`now()`),
  verifiedAt: timestamp("verified_at"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  memberNumber: true,
});

export const insertTransactionSchema = createInsertSchema(transactions).pick({
  userId: true,
  amount: true,
});

export const createTransactionSchema = createInsertSchema(transactions).pick({
  userId: true,
  amount: true,
  uniqueCode: true,
  totalTransfer: true,
});

export const updateTransactionSchema = createInsertSchema(transactions).pick({
  status: true,
  receiptUrl: true,
  verifiedAt: true,
}).partial();

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type CreateTransaction = z.infer<typeof createTransactionSchema>;
export type UpdateTransaction = z.infer<typeof updateTransactionSchema>;
export type Transaction = typeof transactions.$inferSelect;
