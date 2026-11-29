"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Check, Hammer, Package, PhoneCall, Search, Truck } from "lucide-react";
import { btnPrimary, inputCls } from "@/components/ui";

const STAGES = [
  { Icon: PhoneCall, label: "Order confirmed" },
  { Icon: Hammer, label: "Being handcrafted" },
  { Icon: Package, label: "Packed" },
  { Icon: Truck, label: "Out for delivery" },
  { Icon: Check, label: "Delivered" },
];

/** Demo tracking: derives a stable stage from the order ID digits. */
function stageFor(id: string) {
  const digits = id.replace(/\D/g, "");
  return digits ? Number(digits.slice(-2)) % STAGES.length : 1;
}

export function TrackOrder() {
  const initial = useSearchParams().get("id") ?? "";
  const [input, setInput] = useState(initial);
  const [id, setId] = useState(initial);
  const stage = stageFor(id);

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setId(input.trim().toUpperCase());
        }}
        className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-soft sm:flex-row"
      >
        <input value={input} onChange={(e) => setInput(e.target.value)} required placeholder="Order ID" aria-label="Order ID" className={inputCls} />
        <input placeholder="Phone number" type="tel" aria-label="Phone number" className={inputCls} />
        <button className={`${btnPrimary} shrink-0`}>
          <Search className="size-4" /> Track
        </button>
      </form>

      {id && (
        <div key={id} className="animate-fade-up mt-6 rounded-2xl bg-white p-6 shadow-soft">
          <p className="text-sm text-muted">
            Order <strong className="text-ink">{id}</strong>
          </p>
          <p className="font-serif text-2xl font-bold">{STAGES[stage].label}</p>
          <ol className="mt-6 grid gap-4 sm:grid-cols-5">
            {STAGES.map(({ Icon, label }, i) => (
              <li key={label} className="flex items-center gap-3 sm:flex-col sm:text-center">
                <span className={`grid size-11 shrink-0 place-items-center rounded-full ${i <= stage ? "bg-brand text-white" : "bg-peach text-muted"}`}>
                  <Icon className="size-5" />
                </span>
                <span className={`text-xs ${i <= stage ? "font-semibold text-ink" : "text-muted"}`}>{label}</span>
              </li>
            ))}
          </ol>
          <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-peach">
            <div className="h-full rounded-full bg-brand" style={{ width: `${(stage / (STAGES.length - 1)) * 100}%` }} />
          </div>
          <p className="mt-4 text-xs text-muted">Demo tracking — a real store would look this up from its order database.</p>
        </div>
      )}
    </>
  );
}
