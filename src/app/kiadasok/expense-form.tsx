"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import type { Expense } from "@/db/schema";
import type { FormState } from "@/lib/form";
import { VAT_RATES, formatFt, vatFromGross, vatRateLabel } from "@/lib/money";
import {
  Field,
  Select,
  SubmitButton,
  TextArea,
  TextInput,
} from "@/components/form";

/** Javasolt kategóriák. Bármi mást is be lehet írni. */
export const EXPENSE_CATEGORIES = [
  "Anyag, áru",
  "Bérleti díj",
  "Rezsi",
  "Telefon, internet",
  "Üzemanyag, utazás",
  "Szoftver, előfizetés",
  "Könyvelés, ügyintézés",
  "Bankköltség",
  "Egyéb",
];

export function ExpenseForm({
  action,
  expense,
  today,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  /** Mai dátum, az új tételek alapértelmezett dátuma. */
  today: string;
  expense?: Expense;
}) {
  const [state, formAction] = useActionState(action, {});
  const errors = state.errors ?? {};

  const [gross, setGross] = useState(String(expense?.grossAmount ?? ""));
  const [rate, setRate] = useState(expense?.vatRate ?? 27);
  const grossNumber = Number(gross.replace(/[\s.]/g, "")) || 0;
  const vat = vatFromGross(grossNumber, rate);

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Dátum" error={errors.date}>
          <TextInput type="date" name="date" defaultValue={expense?.date ?? today} />
        </Field>
        <Field label="Kategória" error={errors.category} hint="Válassz, vagy írj be újat.">
          <TextInput
            name="category"
            list="expense-categories"
            defaultValue={expense?.category}
          />
          <datalist id="expense-categories">
            {EXPENSE_CATEGORIES.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Leírás" error={errors.description}>
            <TextInput
              name="description"
              defaultValue={expense?.description}
              placeholder="pl. irodaszer, Tesco"
            />
          </Field>
        </div>
        <Field label="Bruttó összeg (Ft)" error={errors.grossAmount} hint="Amit ténylegesen kifizettél.">
          <TextInput
            name="grossAmount"
            inputMode="numeric"
            value={gross}
            onChange={(e) => setGross(e.target.value)}
          />
        </Field>
        <Field label="Áfakulcs" error={errors.vatRate}>
          <Select
            name="vatRate"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
          >
            {VAT_RATES.map((r) => (
              <option key={r} value={r}>
                {vatRateLabel(r)}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <p className="rounded-md bg-slate-100 px-4 py-3 text-sm text-slate-700">
        Nettó: <strong>{formatFt(grossNumber - vat)}</strong> · Áfa (levonható):{" "}
        <strong>{formatFt(vat)}</strong>
      </p>

      <Field label="Megjegyzés" error={errors.note}>
        <TextArea name="note" defaultValue={expense?.note ?? ""} />
      </Field>

      <div className="flex items-center gap-3">
        <SubmitButton>Mentés</SubmitButton>
        <Link href="/kiadasok" className="text-sm text-slate-600 hover:underline">
          Mégse
        </Link>
      </div>
    </form>
  );
}
