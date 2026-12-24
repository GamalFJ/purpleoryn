"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash } from "@phosphor-icons/react";
import { DocumentUploader } from "@/components/admin/DocumentUploader";
import { SaveBar, TextField, inputClass, useAdminForm } from "@/components/admin/fields";
import type { ExtraItem, ServicePrivate } from "@/lib/admin-services";
import { cn } from "@/lib/cn";
import type { ServiceContent, ServiceId } from "@/lib/services";
import { updateServiceContent, updateServicePrivate } from "../actions";

const card = "rounded-[var(--radius-panel)] border border-line bg-surface p-4 sm:p-8";
const iconButton = "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line text-muted hover:border-accent hover:text-ink disabled:opacity-40";

type Column = { name: string; label: string; multiline?: boolean; inputMode?: "decimal" };

// An editable list: add, remove and reorder rows. Each column posts as a
// repeated field, which the action zips back together.
function RowList({
  legend,
  columns,
  initial,
  addLabel,
  hidden,
}: {
  legend: string;
  columns: Column[];
  initial: Record<string, string>[];
  addLabel: string;
  /** A field carried along per row without being edited. */
  hidden?: string;
}) {
  const [rows, setRows] = useState(() => initial.map((values, key) => ({ key, values })));
  const [next, setNext] = useState(initial.length);

  const move = (i: number, step: number) =>
    setRows((list) => {
      const copy = [...list];
      [copy[i], copy[i + step]] = [copy[i + step], copy[i]];
      return copy;
    });

  return (
    <fieldset>
      <legend className="text-[15px] font-semibold">{legend}</legend>
      <ul className="mt-3 space-y-3">
        {rows.map((row, i) => (
          <li key={row.key} className="flex flex-col gap-2 rounded-[var(--radius-field)] border border-line bg-paper p-3 sm:flex-row sm:items-start">
            <div className="grid flex-1 gap-2">
              {columns.map((c) =>
                c.multiline ? (
                  <textarea key={c.name} name={c.name} rows={2} aria-label={`${c.label}, row ${i + 1}`} placeholder={c.label} defaultValue={row.values[c.name]} className={cn(inputClass, "py-2")} />
                ) : (
                  <input key={c.name} name={c.name} aria-label={`${c.label}, row ${i + 1}`} placeholder={c.label} defaultValue={row.values[c.name]} inputMode={c.inputMode} className={cn(inputClass, "h-10")} />
                ),
              )}
              {hidden && <input type="hidden" name={hidden} value={row.values[hidden] ?? ""} />}
            </div>
            <div className="flex gap-1.5">
              <button type="button" className={iconButton} disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up">
                <ArrowUp size={16} />
              </button>
              <button type="button" className={iconButton} disabled={i === rows.length - 1} onClick={() => move(i, 1)} aria-label="Move down">
                <ArrowDown size={16} />
              </button>
              <button type="button" className={cn(iconButton, "text-danger")} onClick={() => setRows((list) => list.filter((r) => r.key !== row.key))} aria-label="Remove">
                <Trash size={16} />
              </button>
            </div>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => {
          setRows((list) => [...list, { key: next, values: {} }]);
          setNext(next + 1);
        }}
        className="mt-3 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-medium hover:border-accent"
      >
        <Plus size={16} /> {addLabel}
      </button>
    </fieldset>
  );
}

export function PublicForm({ id, content, pdfPages }: { id: ServiceId; content: ServiceContent; pdfPages: number }) {
  const { state, pending, onSubmit } = useAdminForm(updateServiceContent.bind(null, id));

  return (
    <form onSubmit={onSubmit} className={cn(card, "space-y-6")}>
      <div>
        <h2 className="text-2xl font-semibold">Public</h2>
        <p className="mt-1 text-sm text-muted">Everything here is shown on the site. Write it in Spanish.</p>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="availability" className="text-[15px] font-semibold">
          Availability
        </label>
        <select id="availability" name="availability" defaultValue={content.availability} className={cn(inputClass, "h-12")}>
          <option value="available">Available</option>
          <option value="coming_soon">Coming soon (early list, no consultation form)</option>
          <option value="hidden">Hidden (removed from the site and the chat)</option>
        </select>
      </div>
      <TextField name="tagline" label="Tagline" defaultValue={content.tagline} required />
      <TextField name="outcome" label="Outcome" defaultValue={content.outcome} multiline required />
      <TextField name="chips" label="Chips" defaultValue={content.chips.join("\n")} multiline help="One per line." />
      <TextField name="ideal_for" label="Ideal for" defaultValue={content.idealFor.join("\n")} multiline rows={6} help="One per line." />
      <RowList
        legend="Lo que recibe"
        addLabel="Add item"
        columns={[
          { name: "receive_title", label: "Title" },
          { name: "receive_text", label: "Text", multiline: true },
        ]}
        initial={content.receives.map((r) => ({ receive_title: r.title, receive_text: r.text }))}
      />
      <RowList
        legend="Monthly quantities"
        addLabel="Add quantity"
        hidden="quantity_key"
        columns={[
          { name: "quantity_value", label: "Value, e.g. Hasta 150" },
          { name: "quantity_label", label: "Label, e.g. conversaciones al mes" },
        ]}
        initial={content.monthly.map((q) => ({ quantity_value: q.value, quantity_label: q.label, quantity_key: q.key ?? "" }))}
      />
      <TextField name="needs" label="What we need from the client" defaultValue={content.needs} multiline />
      <TextField name="notes" label="Extra notes" defaultValue={content.notes.join("\n")} multiline help="One per line. Shown under the line about extras. No amounts." />

      <div className="grid gap-4 border-t border-line pt-6">
        <p className="rounded-[var(--radius-field)] bg-warm-soft px-4 py-3 text-sm font-semibold text-warm-ink">
          Anyone can download this file. Never upload the price document here.
        </p>
        <DocumentUploader name="pdf_url" label="Presentation PDF" folder="documentos" defaultUrl={content.pdfUrl} defaultLabel="Bundled presentation" />
        <TextField name="pdf_pages" label="Pages (only for an uploaded PDF)" defaultValue={pdfPages} inputMode="numeric" />
      </div>
      <SaveBar state={state} pending={pending} label="Save public content" />
    </form>
  );
}

export function PrivateForm({ id, data }: { id: ServiceId; data: ServicePrivate | null }) {
  const { state, pending, onSubmit } = useAdminForm(updateServicePrivate.bind(null, id));
  const price = (v: number | null | undefined) => (v === null || v === undefined ? "" : String(v));

  return (
    <form onSubmit={onSubmit} className={cn(card, "space-y-6 border-dashed border-accent/50")}>
      <div>
        <h2 className="text-2xl font-semibold">Private, never shown on the site</h2>
        <p className="mt-1 text-sm text-muted">Used to prefill orders. An empty field means &ldquo;Not set yet&rdquo;.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField name="setup_price" label="Setup price (RD$)" defaultValue={price(data?.setup_price)} inputMode="decimal" help={data?.setup_price == null ? "Not set yet" : undefined} />
        <TextField name="monthly_price" label="Monthly price (RD$)" defaultValue={price(data?.monthly_price)} inputMode="decimal" help={data?.monthly_price == null ? "Not set yet" : undefined} />
        <TextField name="prepaid_discount_pct" label="Prepaid year discount %" defaultValue={price(data?.prepaid_discount_pct)} inputMode="decimal" />
        <TextField name="payment_split" label="Payment split %" defaultValue={data?.payment_split} help="For example 50/25/25." />
      </div>
      <TextField name="internal_notes" label="Internal notes" defaultValue={data?.internal_notes} multiline rows={4} />
      <RowList
        legend="Extras"
        addLabel="Add extra"
        columns={[
          { name: "extra_name", label: "Name" },
          { name: "extra_unit", label: "Unit" },
          { name: "extra_price", label: "Price (RD$)", inputMode: "decimal" },
        ]}
        initial={(data?.extras ?? []).map((e: ExtraItem) => ({ extra_name: e.name, extra_unit: e.unit, extra_price: price(e.price) }))}
      />
      <SaveBar state={state} pending={pending} label="Save private block" />
    </form>
  );
}
