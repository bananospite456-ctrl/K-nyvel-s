import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { PageHeader } from "@/components/page-header";
import { Loading } from "@/components/ui";
import { formatFt, formatMonth, todayInHungary, vatFromNet } from "@/lib/money";
import { getMonthlySummary } from "@/lib/reports";

export default function Home() {
  return (
    <>
      <PageHeader title="Áttekintés" description="A vállalkozásod számai egy helyen." />
      <Suspense fallback={<Loading />}>
        <Dashboard />
      </Suspense>
      <div className="mt-8 flex flex-wrap gap-3 text-sm">
        <Link href="/szamlak/uj" className="rounded-md border border-slate-300 bg-white px-4 py-2 hover:bg-slate-100">
          🧾 Új számla
        </Link>
        <Link href="/kiadasok/uj" className="rounded-md border border-slate-300 bg-white px-4 py-2 hover:bg-slate-100">
          💸 Új kiadás
        </Link>
      </div>
    </>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-600">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
      {sub && <p className="mt-1 text-xs text-slate-500">{sub}</p>}
    </div>
  );
}

async function Dashboard() {
  await connection();
  const db = await getDb();
  const today = todayInHungary();
  const year = today.slice(0, 4);
  const thisMonth = today.slice(0, 7);

  const [months, unpaid] = await Promise.all([
    getMonthlySummary(),
    db.select().from(schema.invoices).where(eq(schema.invoices.paid, false)),
  ]);

  const yearMonths = months.filter((m) => m.month.startsWith(year));
  const sum = (key: "incomeNet" | "expenseNet") =>
    yearMonths.reduce((total, m) => total + m[key], 0);
  const income = sum("incomeNet");
  const expense = sum("expenseNet");
  const current = months.find((m) => m.month === thisMonth);
  const unpaidTotal = unpaid.reduce(
    (total, i) => total + i.netAmount + vatFromNet(i.netAmount, i.vatRate),
    0,
  );

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Stat label={`Bevétel ${year} (nettó)`} value={formatFt(income)} />
      <Stat label={`Kiadás ${year} (nettó)`} value={formatFt(expense)} />
      <Stat
        label={`Eredmény ${year}`}
        value={formatFt(income - expense)}
        sub="Bevétel mínusz kiadás, adók nélkül"
      />
      <Stat
        label={`Áfa egyenleg, ${formatMonth(thisMonth)}`}
        value={formatFt(current?.vatBalance ?? 0)}
        sub="Pozitív: fizetendő, negatív: visszaigényelhető"
      />
      <Link href="/szamlak" className="sm:col-span-2">
        <Stat
          label="Kifizetetlen számlák"
          value={`${unpaid.length} db`}
          sub={`Összesen ${formatFt(unpaidTotal)} bruttó`}
        />
      </Link>
    </div>
  );
}
