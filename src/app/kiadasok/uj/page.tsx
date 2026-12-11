import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { Loading } from "@/components/ui";
import { todayInHungary } from "@/lib/money";
import { PageHeader } from "@/components/page-header";
import { ExpenseForm } from "../expense-form";
import { createExpense } from "../actions";

export const metadata: Metadata = { title: "Új kiadás · Könyvelés" };

export default function UjKiadasPage() {
  return (
    <>
      <PageHeader title="Új kiadás" />
      <Suspense fallback={<Loading />}>
        <NewForm />
      </Suspense>
    </>
  );
}

async function NewForm() {
  await connection();
  return <ExpenseForm action={createExpense} today={todayInHungary()} />;
}
