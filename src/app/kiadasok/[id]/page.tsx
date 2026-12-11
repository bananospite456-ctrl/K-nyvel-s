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
import { ExpenseForm } from "../expense-form";
import { deleteExpense, updateExpense } from "../actions";

export const metadata: Metadata = { title: "Kiadás szerkesztése · Könyvelés" };

export default function KiadasPage({ params }: PageProps<"/kiadasok/[id]">) {
  return (
    <Suspense fallback={<Loading />}>
      <EditExpense params={params} />
    </Suspense>
  );
}

async function EditExpense({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();

  const db = await getDb();
  const [expense] = await db
    .select()
    .from(schema.expenses)
    .where(eq(schema.expenses.id, id));
  if (!expense) notFound();

  return (
    <>
      <PageHeader
        title={`Kiadás: ${expense.description}`}
        action={<DeleteButton action={deleteExpense.bind(null, id)} />}
      />
      <ExpenseForm action={updateExpense.bind(null, id)} today={todayInHungary()} expense={expense} />
    </>
  );
}
