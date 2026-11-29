"use client";

import { useState } from "react";
import { CircleCheck, Send } from "lucide-react";
import { btnPrimary, inputCls } from "@/components/ui";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="animate-fade-up grid place-items-center rounded-2xl bg-white p-10 text-center shadow-soft">
        <CircleCheck className="size-14 text-leaf" />
        <h2 className="mt-3 font-serif text-2xl font-bold">Message sent!</h2>
        <p className="mt-1 text-muted">Thanks for reaching out — we usually reply within a few hours.</p>
        <button onClick={() => setSent(false)} className="mt-5 text-sm font-semibold text-brand underline">Send another message</button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid gap-4 rounded-2xl bg-white p-6 shadow-soft sm:grid-cols-2 sm:p-8"
    >
      <h2 className="font-serif text-2xl font-bold sm:col-span-2">Send us a message</h2>
      <label className="text-sm font-medium">
        Name
        <input required name="name" autoComplete="name" className={`${inputCls} mt-1`} />
      </label>
      <label className="text-sm font-medium">
        Phone
        <input required name="phone" type="tel" autoComplete="tel" className={`${inputCls} mt-1`} />
      </label>
      <label className="text-sm font-medium sm:col-span-2">
        Email
        <input name="email" type="email" autoComplete="email" className={`${inputCls} mt-1`} />
      </label>
      <label className="text-sm font-medium sm:col-span-2">
        Subject
        <select name="subject" className={`${inputCls} mt-1`}>
          <option>Order question</option>
          <option>Custom design</option>
          <option>Bulk / corporate gifting</option>
          <option>Other</option>
        </select>
      </label>
      <label className="text-sm font-medium sm:col-span-2">
        Message
        <textarea required name="message" rows={5} className={`${inputCls} mt-1`} />
      </label>
      <button className={`${btnPrimary} sm:col-span-2 sm:justify-self-start`}>
        <Send className="size-4" /> Send Message
      </button>
    </form>
  );
}
