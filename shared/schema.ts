import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("individual"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const portfolios = pgTable("portfolios", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  cryptoId: text("crypto_id").notNull(),
  cryptoSymbol: text("crypto_symbol").notNull(),
  cryptoName: text("crypto_name").notNull(),
  quantity: real("quantity").notNull(),
  purchasePrice: real("purchase_price").notNull(),
  totalAmount: real("total_amount").notNull(),
  transactionId: text("transaction_id").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  cryptoId: text("crypto_id").notNull(),
  cryptoSymbol: text("crypto_symbol").notNull(),
  cryptoName: text("crypto_name").notNull(),
  amount: real("amount").notNull(),
  quantity: real("quantity").notNull(),
  fee: real("fee").notNull(),
  totalAmount: real("total_amount").notNull(),
  status: text("status").notNull().default("completed"),
  cardNumber: text("card_number").notNull(),
  cardholderName: text("cardholder_name").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertPortfolioSchema = createInsertSchema(portfolios).omit({
  id: true,
  createdAt: true,
});

export const insertTransactionSchema = createInsertSchema(transactions).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertPortfolio = z.infer<typeof insertPortfolioSchema>;
export type Portfolio = typeof portfolios.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type Transaction = typeof transactions.$inferSelect;
