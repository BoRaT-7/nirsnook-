"use client";

import Link from "next/link";
import { useState } from "react";
import { CircleCheck, Lock } from "lucide-react";
import { StringArt } from "@/components/StringArt";
import { PageHero, btnPrimary, inputCls } from "@/components/ui";
import { useCartLines } from "@/lib/cart";
import { formatPrice, shippingFee } from "@/lib/format";
import { shop, useHydrated, useShop } from "@/lib/store";

const DISTRICTS = ["Dhaka", "Chattogram", "Gazipur", "Narayanganj", "Sylhet", "Khulna", "Rajshahi", "Barishal", "Rangpur", "Mymensingh", "Cumilla", "Other"];
const PAYMENTS = [
  { id: "cod", label: "Cash on Delivery" },
  { id: "bkash", label: "bKash" },
  { id: "nagad", label: "Nagad" },
  { id: "card", label: "Debit / Credit Card" },
];

export default function CheckoutPage() {
  const hydrated = useHydrated();
  const { user } = useShop();
  const { lines, subtotal } = useCartLines();
  const [district, setDistrict] = useState("Dhaka");
  const [payment, setPayment] = useState("cod");
  const [placed, setPlaced] = useState<{ id: string; total: number } | null>(null);
  const shipping = shippingFee(subtotal, district === "Dhaka");
  const total = subtotal + shipping;

  if (placed) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16">
        <div className="animate-fade-up rounded-2xl bg-white p-10 text-center shadow-card">
          <CircleCheck className="mx-auto size-16 text-leaf" />
          <h1 className="mt-4 font-serif text-3xl font-bold">Thank you for your order!</h1>
          <p className="mt-2 text-muted">
            Order <strong className="text-ink">{placed.id}</strong> · {formatPrice(placed.total)}
          </p>
          <p className="mt-2 text-sm text-muted">We&apos;ll call you shortly to confirm. Your piece will be handmade and shipped within 3–5 days.</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href={`/track-order?id=${placed.id}`} className={btnPrimary}>Track Order</Link>
            <Link href="/shop" className="rounded-full border border-brand px-6 py-3 text-sm font-semibold">Keep Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageHero title="Checkout" crumbs={[{ href: "/cart", label: "Cart" }, { label: "Checkout" }]} />
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
        {!hydrated ? (
          <div className="h-64 animate-pulse rounded-2xl bg-white/70" />
        ) : lines.length === 0 ? (
          <div className="rounded-2xl bg-white p-12 text-center shadow-soft">
            <p className="font-serif text-2xl font-bold">Nothing to check out yet</p>
            <Link href="/shop" className={`${btnPrimary} mt-6`}>Go to Shop</Link>
          </div>
        ) : (
          <form
            className="grid gap-8 lg:grid-cols-[1fr_380px]"
            onSubmit={(e) => {
              e.preventDefault();
              const id = "SA" + String(Date.now()).slice(-7);
              setPlaced({ id, total });
              shop.clearCart();
              window.scrollTo({ top: 0 });
            }}
          >
            <div className="space-y-6 rounded-2xl bg-white p-6 shadow-soft sm:p-8">
              <section>
                <h2 className="mb-4 font-serif text-xl font-bold">Delivery details</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input required name="name" placeholder="Full name" autoComplete="name" defaultValue={user?.name} className={inputCls} />
                  <input required name="phone" type="tel" placeholder="Phone (01XXXXXXXXX)" autoComplete="tel" pattern="(\+?88)?01[3-9][0-9]{8}" title="Bangladeshi mobile number, e.g. 01712345678" className={inputCls} />
                  <input name="email" type="email" placeholder="Email (optional)" autoComplete="email" defaultValue={user?.email} className={`${inputCls} sm:col-span-2`} />
                  <select value={district} onChange={(e) => setDistrict(e.target.value)} className={inputCls} aria-label="District">
                    {DISTRICTS.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                  <input required name="area" placeholder="Area / Thana" className={inputCls} />
                  <textarea required name="address" rows={2} placeholder="House, road, landmark" autoComplete="street-address" className={`${inputCls} sm:col-span-2`} />
                  <textarea name="note" rows={2} placeholder="Order note — e.g. name to write on the piece (optional)" className={`${inputCls} sm:col-span-2`} />
                </div>
              </section>
              <section>
                <h2 className="mb-4 font-serif text-xl font-bold">Payment method</h2>
                <div className="grid gap-2 sm:grid-cols-2">
                  {PAYMENTS.map((p) => (
                    <label
                      key={p.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm transition ${payment === p.id ? "border-brand bg-peach" : "border-peach-dark"}`}
                    >
                      <input type="radio" name="payment" value={p.id} checked={payment === p.id} onChange={() => setPayment(p.id)} className="accent-brand" />
                      {p.label}
                    </label>
                  ))}
                </div>
                {payment !== "cod" && <p className="mt-3 text-xs text-muted">You&apos;ll receive a secure payment link after we confirm your order by phone.</p>}
              </section>
            </div>

            <aside className="h-fit rounded-2xl bg-white p-6 shadow-soft lg:sticky lg:top-24">
              <h2 className="font-serif text-xl font-bold">Your order</h2>
              <ul className="mt-4 space-y-3">
                {lines.map((l) => (
                  <li key={l.slug + l.size} className="flex items-center gap-3 text-sm">
                    <StringArt design={l.product.design} title={l.product.name} className="w-14 shrink-0" />
                    <div className="flex-1">
                      <p className="font-medium">{l.product.name}</p>
                      <p className="text-xs text-muted">
                        {l.sizeLabel} × {l.qty}
                      </p>
                    </div>
                    <span>{formatPrice(l.total)}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-4 space-y-2 border-t border-peach-dark pt-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">Subtotal</dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Shipping ({district === "Dhaka" ? "inside Dhaka" : "outside Dhaka"})</dt>
                  <dd>{shipping ? formatPrice(shipping) : "Free"}</dd>
                </div>
              </dl>
              <div className="mt-3 flex justify-between border-t border-peach-dark pt-3 text-lg font-bold">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <button className={`${btnPrimary} mt-5 w-full`}>
                <Lock className="size-4" /> Place Order
              </button>
            </aside>
          </form>
        )}
      </div>
    </>
  );
}
