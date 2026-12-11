"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import type { Invoice } from "@/db/schema";
import type { FormState } from "@/lib/form";
import { VAT_RATES, formatFt, vatFromNet, vatRateLabel } from "@/lib/money";
import {
  Field,
  Select,
  SubmitButton,
  TextArea,
  TextInput,
} from "@/components/form";

export function InvoiceForm({
  action,
  invoice,
  today,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  /** Mai dátum, az új tételek alapértelmezett dátuma. */
  today: string;
  invoice?: Invoice;
}) {
  const [state, formAction] = useActionState(action, {});
  const errors = state.errors ?? {};

  const [net, setNet] = useState(String(invoice?.netAmount ?? ""));
  const [rate, setRate] = useState(invoice?.vatRate ?? 27);
  const netNumber = Number(net.replace(/[\s.]/g, "")) || 0;
  const vat = vatFromNet(netNumber, rate);

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Számlaszám" error={errors.number}>
          <TextInput name="number" defaultValue={invoice?.number} placeholder="pl. 2026/001" />
        </Field>
        <Field label="Vevő (partner)" error={errors.partner}>
          <TextInput name="partner" defaultValue={invoice?.partner} />
        </Field>
        <Field label="Kelte" error={errors.issueDate}>
          <TextInput type="date" name="issueDate" defaultValue={invoice?.issueDate ?? today} />
        </Field>
        <Field
          label="Teljesítés dátuma"
          error={errors.fulfillmentDate}
          hint="Ez alapján kerül az áfa a megfelelő hónapba."
        >
          <TextInput
            type="date"
            name="fulfillmentDate"
            defaultValue={invoice?.fulfillmentDate ?? today}
          />
        </Field>
        <Field label="Fizetési határidő" error={errors.dueDate}>
          <TextInput type="date" name="dueDate" defaultValue={invoice?.dueDate ?? ""} />
        </Field>
        <div />
        <Field label="Nettó összeg (Ft)" error={errors.netAmount}>
          <TextInput
            name="netAmount"
            inputMode="numeric"
            value={net}
            onChange={(e) => setNet(e.target.value)}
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
        Áfa: <strong>{formatFt(vat)}</strong> · Bruttó:{" "}
        <strong>{formatFt(netNumber + vat)}</strong>
      </p>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="paid" defaultChecked={invoice?.paid} className="h-4 w-4" />
        Ki van fizetve
      </label>

      <Field label="Megjegyzés" error={errors.note}>
        <TextArea name="note" defaultValue={invoice?.note ?? ""} />
      </Field>

      <div className="flex items-center gap-3">
        <SubmitButton>Mentés</SubmitButton>
        <Link href="/szamlak" className="text-sm text-slate-600 hover:underline">
          Mégse
        </Link>
      </div>
    </form>
  );
}
