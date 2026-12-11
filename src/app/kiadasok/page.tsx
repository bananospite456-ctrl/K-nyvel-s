import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { desc } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { PageHeader } from "@/components/page-header";
import { ButtonLink, Card, EmptyState, Loading, td, tdRight, th, thRight } from "@/components/ui";
import { formatDate, formatFt, vatFromGross } from "@/lib/money";

export const metadata: Metadata = { title: "Kiadások · Könyvelés" };

export default function KiadasokPage() {
  return (
    <>
      <PageHeader
        title="Kiadások"
        description="Költségek, vásárlások rögzítése kategóriák szerint."
        action={<ButtonLink href="/kiadasok/uj">+ Új kiadás</ButtonLink>}
      />
      <Suspense fallback={<Loading />}>
        <ExpenseList />
      </Suspense>
    </>
  );
}

async function ExpenseList() {
  await connection();
  const db = await getDb();
  const rows = await db
    .select()
    .from(schema.expenses)
    .orderBy(desc(schema.expenses.date), desc(schema.expenses.id));

  if (rows.length === 0) {
    return <EmptyState>Még nincs kiadás. Kattints az „Új kiadás” gombra!</EmptyState>;
  }

  const totalGross = rows.reduce((sum, r) => sum + r.grossAmount, 0);
  const totalVat = rows.reduce((sum, r) => sum + vatFromGross(r.grossAmount, r.vatRate), 0);

  return (
    <Card>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className={th}>Dátum</th>
              <th className={th}>Leírás</th>
              <th className={th}>Kategória</th>
              <th className={thRight}>Nettó</th>
              <th className={thRight}>Áfa</th>
              <th className={thRight}>Bruttó</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => {
              const vat = vatFromGross(row.grossAmount, row.vatRate);
              return (
                <tr key={row.id} className="hover:bg-slate-50">
                  <td className={td}>{formatDate(row.date)}</td>
                  <td className={td}>
                    <Link href={`/kiadasok/${row.id}`} className="font-medium hover:underline">
                      {row.description}
                    </Link>
                  </td>
                  <td className={td}>{row.category}</td>
                  <td className={tdRight}>{formatFt(row.grossAmount - vat)}</td>
                  <td className={tdRight}>
                    {formatFt(vat)} <span className="text-slate-400">({row.vatRate}%)</span>
                  </td>
                  <td className={tdRight}>{formatFt(row.grossAmount)}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot className="border-t border-slate-200 bg-slate-50 font-medium">
            <tr>
              <td className={td} colSpan={3}>Összesen ({rows.length} db)</td>
              <td className={tdRight}>{formatFt(totalGross - totalVat)}</td>
              <td className={tdRight}>{formatFt(totalVat)}</td>
              <td className={tdRight}>{formatFt(totalGross)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </Card>
  );
}
