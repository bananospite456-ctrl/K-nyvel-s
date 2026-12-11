"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb, schema } from "@/db";
import { FormReader, type FormState } from "@/lib/form";

function readInvoice(formData: FormData) {
  const f = new FormReader(formData);
  const values = {
    number: f.text("number"),
    partner: f.text("partner"),
    issueDate: f.date("issueDate") ?? "",
    fulfillmentDate: f.date("fulfillmentDate") ?? "",
    dueDate: f.date("dueDate", { required: false }),
    netAmount: f.amount("netAmount"),
    vatRate: f.integer("vatRate"),
    paid: f.checkbox("paid"),
    note: f.optionalText("note"),
  };
  return { f, values };
}

export async function createInvoice(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const { f, values } = readInvoice(formData);
  if (!f.ok) return { errors: f.errors };

  const db = await getDb();
  await db.insert(schema.invoices).values(values);

  revalidatePath("/", "layout");
  redirect("/szamlak");
}

export async function updateInvoice(
  id: number,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const { f, values } = readInvoice(formData);
  if (!f.ok) return { errors: f.errors };

  const db = await getDb();
  await db.update(schema.invoices).set(values).where(eq(schema.invoices.id, id));

  revalidatePath("/", "layout");
  redirect("/szamlak");
}

export async function deleteInvoice(id: number) {
  const db = await getDb();
  await db.delete(schema.invoices).where(eq(schema.invoices.id, id));

  revalidatePath("/", "layout");
  redirect("/szamlak");
}
