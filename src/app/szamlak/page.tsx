import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { desc } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { PageHeader } from "@/components/page-header";
import { ButtonLink, Card, EmptyState, Loading, td, tdRight, th, thRight } from "@/components/ui";
import { formatDate, formatFt, vatFromNet } from "@/lib/money";

export const metadata: Metadata = { title: "Számlák · Könyvelés" };

export default function SzamlakPage() {
  return (
    <>
      <PageHeader
        title="Számlák"
        description="Kiállított számlák (bevételek) nyilvántartása."
        action={<ButtonLink href="/szamlak/uj">+ Új számla</ButtonLink>}
      />
      <Suspense fallback={<Loading />}>
        <InvoiceList />
      </Suspense>
    </>
  );
}

async function InvoiceList() {
  await connection();
  const db = await getDb();
  const rows = await db
    .select()
    .from(schema.invoices)
    .orderBy(desc(schema.invoices.issueDate), desc(schema.invoices.id));

  if (rows.length === 0) {
    return <EmptyState>Még nincs számla. Kattints az „Új számla” gombra!</EmptyState>;
  }

  const totalNet = rows.reduce((sum, r) => sum + r.netAmount, 0);
  const totalVat = rows.reduce((sum, r) => sum + vatFromNet(r.netAmount, r.vatRate), 0);

  return (
    <Card>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className={th}>Számlaszám</th>
              <th className={th}>Vevő</th>
              <th className={th}>Kelte</th>
              <th className={th}>Határidő</th>
              <th className={thRight}>Nettó</th>
              <th className={thRight}>Áfa</th>
              <th className={thRight}>Bruttó</th>
              <th className={th}>Állapot</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => {
              const vat = vatFromNet(row.netAmount, row.vatRate);
              return (
                <tr key={row.id} className="hover:bg-slate-50">
                  <td className={td}>
                    <Link href={`/szamlak/${row.id}`} className="font-medium hover:underline">
                      {row.number}
                    </Link>
                  </td>
                  <td className={td}>{row.partner}</td>
                  <td className={td}>{formatDate(row.issueDate)}</td>
                  <td className={td}>{formatDate(row.dueDate)}</td>
                  <td className={tdRight}>{formatFt(row.netAmount)}</td>
                  <td className={tdRight}>
                    {formatFt(vat)} <span className="text-slate-400">({row.vatRate}%)</span>
                  </td>
                  <td className={tdRight}>{formatFt(row.netAmount + vat)}</td>
                  <td className={td}>
                    {row.paid ? (
                      <span className="rounded bg-green-100 px-2 py-0.5 text-xs text-green-800">Fizetve</span>
                    ) : (
                      <span className="rounded bg-amber-100 px-2 py-0.5 text-xs text-amber-800">Nyitott</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot className="border-t border-slate-200 bg-slate-50 font-medium">
            <tr>
              <td className={td} colSpan={4}>Összesen ({rows.length} db)</td>
              <td className={tdRight}>{formatFt(totalNet)}</td>
              <td className={tdRight}>{formatFt(totalVat)}</td>
              <td className={tdRight}>{formatFt(totalNet + totalVat)}</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
    </Card>
  );
}
