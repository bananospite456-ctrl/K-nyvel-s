import { getDb, schema } from "@/db";
import { vatFromGross, vatFromNet } from "./money";

export type MonthSummary = {
  month: string; // "2026-12"
  incomeNet: number; // bevétel nettó
  outputVat: number; // fizetendő áfa (számlákból)
  expenseNet: number; // kiadás nettó
  inputVat: number; // levonható áfa (kiadásokból)
  vatBalance: number; // fizetendő - levonható (negatív = visszaigényelhető)
};

/**
 * Havi összesítő az összes számlából és kiadásból.
 * Egyszerűsítés: a számla a teljesítés dátuma, a kiadás a dátuma
 * szerinti hónapba kerül. Kis adatmennyiségre készült (mindent beolvas).
 */
export async function getMonthlySummary(): Promise<MonthSummary[]> {
  const db = await getDb();
  const [invoices, expenses] = await Promise.all([
    db.select().from(schema.invoices),
    db.select().from(schema.expenses),
  ]);

  const months = new Map<string, MonthSummary>();
  const get = (date: string) => {
    const month = date.slice(0, 7);
    let m = months.get(month);
    if (!m) {
      m = { month, incomeNet: 0, outputVat: 0, expenseNet: 0, inputVat: 0, vatBalance: 0 };
      months.set(month, m);
    }
    return m;
  };

  for (const inv of invoices) {
    const m = get(inv.fulfillmentDate);
    m.incomeNet += inv.netAmount;
    m.outputVat += vatFromNet(inv.netAmount, inv.vatRate);
  }
  for (const exp of expenses) {
    const m = get(exp.date);
    const vat = vatFromGross(exp.grossAmount, exp.vatRate);
    m.expenseNet += exp.grossAmount - vat;
    m.inputVat += vat;
  }
  for (const m of months.values()) m.vatBalance = m.outputVat - m.inputVat;

  return [...months.values()].sort((a, b) => b.month.localeCompare(a.month));
}
