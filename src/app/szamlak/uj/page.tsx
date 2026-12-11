import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { Loading } from "@/components/ui";
import { todayInHungary } from "@/lib/money";
import { PageHeader } from "@/components/page-header";
import { InvoiceForm } from "../invoice-form";
import { createInvoice } from "../actions";

export const metadata: Metadata = { title: "Új számla · Könyvelés" };

export default function UjSzamlaPage() {
  return (
    <>
      <PageHeader title="Új számla" />
      <Suspense fallback={<Loading />}>
        <NewForm />
      </Suspense>
    </>
  );
}

async function NewForm() {
  await connection();
  return <InvoiceForm action={createInvoice} today={todayInHungary()} />;
}
