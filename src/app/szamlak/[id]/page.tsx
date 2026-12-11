import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { PageHeader } from "@/components/page-header";
import { DeleteButton } from "@/components/form";
import { Loading } from "@/components/ui";
import { todayInHungary } from "@/lib/money";
import { InvoiceForm } from "../invoice-form";
import { deleteInvoice, updateInvoice } from "../actions";

export const metadata: Metadata = { title: "Számla szerkesztése · Könyvelés" };

export default function SzamlaPage({ params }: PageProps<"/szamlak/[id]">) {
  return (
    <Suspense fallback={<Loading />}>
      <EditInvoice params={params} />
    </Suspense>
  );
}

async function EditInvoice({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();

  const db = await getDb();
  const [invoice] = await db
    .select()
    .from(schema.invoices)
    .where(eq(schema.invoices.id, id));
  if (!invoice) notFound();

  return (
    <>
      <PageHeader
        title={`Számla: ${invoice.number}`}
        action={<DeleteButton action={deleteInvoice.bind(null, id)} />}
      />
      <InvoiceForm action={updateInvoice.bind(null, id)} today={todayInHungary()} invoice={invoice} />
    </>
  );
}
