import {
  boolean,
  date,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

// Minden összeg egész forintban van tárolva (nincs fillér).
// Az áfakulcs százalékban: 27, 18, 5 vagy 0 (= áfamentes / alanyi adómentes).

/** Kiállított számlák (bevétel). */
export const invoices = pgTable("invoices", {
  id: serial("id").primaryKey(),
  number: text("number").notNull(), // számlaszám
  partner: text("partner").notNull(), // vevő neve
  issueDate: date("issue_date", { mode: "string" }).notNull(), // kelte
  fulfillmentDate: date("fulfillment_date", { mode: "string" }).notNull(), // teljesítés
  dueDate: date("due_date", { mode: "string" }), // fizetési határidő
  netAmount: integer("net_amount").notNull(), // nettó összeg (Ft)
  vatRate: integer("vat_rate").notNull(), // áfakulcs (%)
  paid: boolean("paid").notNull().default(false), // ki van-e fizetve
  note: text("note"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

/** Kiadások, költségek. */
export const expenses = pgTable("expenses", {
  id: serial("id").primaryKey(),
  date: date("date", { mode: "string" }).notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  grossAmount: integer("gross_amount").notNull(), // bruttó összeg (Ft), ahogy a blokkon van
  vatRate: integer("vat_rate").notNull(), // áfakulcs (%), 0 ha nincs levonható áfa
  note: text("note"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type Invoice = typeof invoices.$inferSelect;
export type NewInvoice = typeof invoices.$inferInsert;
export type Expense = typeof expenses.$inferSelect;
export type NewExpense = typeof expenses.$inferInsert;
