import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { PageHeader } from "@/components/page-header";
import { Card, EmptyState, Loading, td, tdRight, th, thRight } from "@/components/ui";
import { formatFt, formatMonth } from "@/lib/money";
import { getMonthlySummary } from "@/lib/reports";

export const metadata: Metadata = { title: "Áfa · Könyvelés" };

export default function AfaPage() {
  return (
    <>
      <PageHeader
        title="Áfa"
        description="Fizetendő és levonható áfa havi bontásban, a számlák és kiadások alapján."
      />
      <Suspense fallback={<Loading />}>
        <VatTable />
      </Suspense>
      <p className="mt-6 max-w-2xl text-xs text-slate-500">
        Tájékoztató számítás: a számlák a teljesítés dátuma, a kiadások a
        rögzített dátum szerint kerülnek a hónapokba. A bevallás előtt
        egyeztesd a könyvelőddel.
      </p>
    </>
  );
}

async function VatTable() {
  await connection();
  const months = await getMonthlySummary();

  if (months.length === 0) {
    return <EmptyState>Még nincs adat. Rögzíts számlát vagy kiadást!</EmptyState>;
  }

  return (
    <Card>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className={th}>Hónap</th>
              <th className={thRight}>Fizetendő áfa</th>
              <th className={thRight}>Levonható áfa</th>
              <th className={thRight}>Egyenleg</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {months.map((m) => (
              <tr key={m.month}>
                <td className={td}>{formatMonth(m.month)}</td>
                <td className={tdRight}>{formatFt(m.outputVat)}</td>
                <td className={tdRight}>{formatFt(m.inputVat)}</td>
                <td className={`${tdRight} font-medium`}>
                  {m.vatBalance >= 0 ? (
                    <>Fizetendő: {formatFt(m.vatBalance)}</>
                  ) : (
                    <span className="text-green-700">
                      Visszaigényelhető: {formatFt(-m.vatBalance)}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
