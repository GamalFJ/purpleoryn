"use client";

import { useState } from "react";
import { SaveBar, inputClass, useAdminForm } from "@/components/admin/fields";
import { buildStages, parseSplit, type ServicePrivate } from "@/lib/admin-services";
import { cn } from "@/lib/cn";
import { SERVICE_IDS, serviceName, type ServiceId } from "@/lib/services";
import { createOrder } from "../../actions";

const amount = (v: string) => Number(v.replace(/[^\d.]/g, "")) || 0;

export function OrderForm({
  leadId,
  initialService,
  currency,
  prices,
}: {
  leadId: string;
  initialService: ServiceId;
  currency: string;
  prices: ServicePrivate[];
}) {
  const { state, pending, onSubmit } = useAdminForm(createOrder);
  // Private prices are in RD$, so they only prefill Dominican orders.
  const priceOf = (id: ServiceId) => (currency === "DOP" ? prices.find((p) => p.service_id === id) : undefined);
  const splitOf = (id: ServiceId) => parseSplit(prices.find((p) => p.service_id === id)?.payment_split);
  const stagesFor = (total: string, id: ServiceId) => buildStages(amount(total), splitOf(id)).map((s) => ({ label: s.label, amount: s.amount.toFixed(2) }));
  const initial = String(priceOf(initialService)?.setup_price ?? "");

  const [service, setService] = useState<ServiceId>(initialService);
  const [setup, setSetup] = useState(initial);
  const [monthly, setMonthly] = useState(String(priceOf(initialService)?.monthly_price ?? ""));
  const [stages, setStages] = useState(() => stagesFor(initial, initialService));

  const field = "flex flex-col gap-2 text-[15px] font-semibold";

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-5 rounded-[var(--radius-panel)] border border-line bg-surface p-4 sm:p-8">
      <input type="hidden" name="lead_id" value={leadId} />
      <input type="hidden" name="currency" value={currency} />
      <label className={field}>
        Service
        <select
          name="service"
          value={service}
          onChange={(e) => {
            const id = e.target.value as ServiceId;
            const next = String(priceOf(id)?.setup_price ?? "");
            setService(id);
            setSetup(next);
            setMonthly(String(priceOf(id)?.monthly_price ?? ""));
            setStages(stagesFor(next, id));
          }}
          className={cn(inputClass, "h-12 font-normal")}
        >
          {SERVICE_IDS.map((id) => (
            <option key={id} value={id}>
              {serviceName(id)}
            </option>
          ))}
        </select>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={field}>
          Setup price ({currency})
          <input
            name="one_time_price"
            inputMode="decimal"
            required
            value={setup}
            onChange={(e) => {
              setSetup(e.target.value);
              setStages(stagesFor(e.target.value, service));
            }}
            className={cn(inputClass, "h-12 font-normal")}
          />
        </label>
        <label className={field}>
          Monthly price ({currency})
          <input name="monthly_price" inputMode="decimal" required value={monthly} onChange={(e) => setMonthly(e.target.value)} className={cn(inputClass, "h-12 font-normal")} />
        </label>
      </div>
      <fieldset className="space-y-3">
        <legend className="text-[15px] font-semibold">Payment stages (they must add up to the setup price)</legend>
        {stages.map((s, i) => (
          <div key={i} className="grid grid-cols-[1fr_10rem] gap-2">
            <input
              name="stage_label"
              aria-label={`Stage ${i + 1} name`}
              value={s.label}
              onChange={(e) => setStages((list) => list.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))}
              className={cn(inputClass, "h-11")}
            />
            <input
              name="stage_amount"
              inputMode="decimal"
              aria-label={`Stage ${i + 1} amount`}
              value={s.amount}
              onChange={(e) => setStages((list) => list.map((x, j) => (j === i ? { ...x, amount: e.target.value } : x)))}
              className={cn(inputClass, "h-11")}
            />
          </div>
        ))}
      </fieldset>
      <SaveBar state={state} pending={pending} label="Create order" />
    </form>
  );
}
