"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb, schema } from "@/db";
import { FormReader, type FormState } from "@/lib/form";

function readExpense(formData: FormData) {
  const f = new FormReader(formData);
  const values = {
    date: f.date("date") ?? "",
    category: f.text("category"),
    description: f.text("description"),
    grossAmount: f.amount("grossAmount"),
    vatRate: f.integer("vatRate"),
    note: f.optionalText("note"),
  };
  return { f, values };
}

export async function createExpense(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const { f, values } = readExpense(formData);
  if (!f.ok) return { errors: f.errors };

  const db = await getDb();
  await db.insert(schema.expenses).values(values);

  revalidatePath("/", "layout");
  redirect("/kiadasok");
}

export async function updateExpense(
  id: number,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const { f, values } = readExpense(formData);
  if (!f.ok) return { errors: f.errors };

  const db = await getDb();
  await db.update(schema.expenses).set(values).where(eq(schema.expenses.id, id));

  revalidatePath("/", "layout");
  redirect("/kiadasok");
}

export async function deleteExpense(id: number) {
  const db = await getDb();
  await db.delete(schema.expenses).where(eq(schema.expenses.id, id));

  revalidatePath("/", "layout");
  redirect("/kiadasok");
}
