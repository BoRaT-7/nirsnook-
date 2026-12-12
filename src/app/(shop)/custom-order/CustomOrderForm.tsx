"use client";

import { useRef, useState } from "react";
import { CircleCheck, CloudUpload, X } from "lucide-react";
import { StringArt } from "@/components/StringArt";
import { btnPrimary, inputCls } from "@/components/ui";
import { formatPrice } from "@/lib/format";

const BASES = [
  { id: "heart", label: "Heart", design: "heart" },
  { id: "names", label: "Names / Initials", design: "couple" },
  { id: "quote", label: "Quote / Words", design: "dream-big" },
  { id: "portrait", label: "Portrait / Photo", design: "mandala" },
  { id: "other", label: "Something else", design: "tree" },
];
const SIZES = [
  { id: "s", label: 'Small 12×12"', price: 1499 },
  { id: "m", label: 'Medium 16×16"', price: 1999 },
  { id: "l", label: 'Large 20×20"', price: 2599 },
  { id: "xl", label: 'XL 24×36"', price: 3999 },
];
const THREADS = [
  { name: "Red", hex: "#e0262c" },
  { name: "White", hex: "#f4ead8" },
  { name: "Gold", hex: "#e8b649" },
  { name: "Pink", hex: "#ee6c8d" },
  { name: "Black", hex: "#1f1410" },
  { name: "Blue", hex: "#3d8fd6" },
  { name: "Green", hex: "#4f9b36" },
  { name: "Multicolour", hex: "conic-gradient(#e0262c, #e8b649, #4f9b36, #3d8fd6, #ee6c8d, #e0262c)" },
];
const BOARDS = ["Dark walnut", "Natural pine", "Matte black", "White wash"];

export function CustomOrderForm() {
  const [base, setBase] = useState(BASES[0]);
  const [size, setSize] = useState(SIZES[0]);
  const [thread, setThread] = useState(THREADS[0].name);
  const [board, setBoard] = useState(BOARDS[0]);
  const [file, setFile] = useState<{ url: string; name: string } | null>(null);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const pick = (f: File | undefined) => {
    setError("");
    if (!f) return;
    if (!/^image\/(png|jpe?g|webp)$/.test(f.type)) return setError("Please upload a JPG, PNG or WEBP image.");
    if (f.size > 5 * 1024 * 1024) return setError("Image must be 5MB or smaller.");
    if (file) URL.revokeObjectURL(file.url);
    setFile({ url: URL.createObjectURL(f), name: f.name });
  };

  if (submitted) {
    return (
      <div className="animate-fade-up mx-auto max-w-xl rounded-2xl bg-white p-10 text-center shadow-card">
        <CircleCheck className="mx-auto size-14 text-leaf" />
        <h2 className="mt-4 font-serif text-2xl font-bold">Request received!</h2>
        <p className="mt-2 text-muted">
          Your reference is <strong className="text-ink">{submitted}</strong>. Our artists will send a free digital preview to you within 24 hours via
          WhatsApp or email.
        </p>
        <button onClick={() => setSubmitted(null)} className={`${btnPrimary} mt-6`}>
          Start another design
        </button>
      </div>
    );
  }

  return (
    <form
      className="grid gap-8 lg:grid-cols-[1.4fr_1fr]"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted("SA-C" + String(Date.now()).slice(-6));
      }}
    >
      <div className="space-y-7 rounded-2xl bg-white p-6 shadow-soft sm:p-8">
        <Step n={1} title="Upload your image or idea">
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              pick(e.dataTransfer.files[0]);
            }}
            className="relative flex flex-col items-center rounded-xl border-2 border-dashed border-peach-dark bg-cream p-6 text-center"
          >
            {file ? (
              <div className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
                <img src={file.url} alt="Your upload" className="size-24 rounded-lg object-cover shadow-soft" />
                <div className="text-left">
                  <p className="text-sm font-semibold">{file.name}</p>
                  <button
                    type="button"
                    onClick={() => {
                      URL.revokeObjectURL(file.url);
                      setFile(null);
                    }}
                    className="mt-1 flex items-center gap-1 text-xs text-heart"
                  >
                    <X className="size-3" /> Remove
                  </button>
                </div>
              </div>
            ) : (
              <>
                <CloudUpload className="size-10 stroke-[1.3] text-brand" />
                <p className="mt-2 text-sm font-semibold">Drag & drop or</p>
                <button type="button" onClick={() => inputRef.current?.click()} className="mt-2 rounded-full bg-brand px-4 py-1.5 text-xs font-semibold text-white">
                  Browse files
                </button>
                <p className="mt-2 text-xs text-muted">JPG, PNG (Max 5MB)</p>
              </>
            )}
            <input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
          </div>
          {error && <p className="mt-2 text-sm text-heart">{error}</p>}
          <label className="mt-4 block text-sm font-medium" htmlFor="idea">Or describe your idea</label>
          <textarea id="idea" name="idea" rows={3} className={`${inputCls} mt-1`} placeholder="e.g. Our initials S & R inside a red heart, with our wedding date underneath" />
        </Step>

        <Step n={2} title="Choose a style, size & colours">
          <div className="flex flex-wrap gap-2">
            {BASES.map((b) => (
              <Chip key={b.id} active={base.id === b.id} onClick={() => setBase(b)}>{b.label}</Chip>
            ))}
          </div>
          <p className="mb-2 mt-5 text-sm font-medium">Size</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {SIZES.map((s) => (
              <button
                type="button"
                key={s.id}
                onClick={() => setSize(s)}
                aria-pressed={size.id === s.id}
                className={`rounded-lg border p-3 text-left text-sm transition ${size.id === s.id ? "border-brand bg-peach" : "border-peach-dark hover:border-brand"}`}
              >
                <span className="block font-semibold">{s.label}</span>
                <span className="text-xs text-muted">from {formatPrice(s.price)}</span>
              </button>
            ))}
          </div>
          <p className="mb-2 mt-5 text-sm font-medium">Thread colour: <span className="text-muted">{thread}</span></p>
          <div className="flex flex-wrap gap-2.5">
            {THREADS.map((t) => (
              <button
                type="button"
                key={t.name}
                onClick={() => setThread(t.name)}
                aria-label={t.name}
                aria-pressed={thread === t.name}
                className={`size-8 rounded-full border-2 transition ${thread === t.name ? "scale-110 border-brand ring-2 ring-brand/30" : "border-white shadow-soft"}`}
                style={{ background: t.hex }}
              />
            ))}
          </div>
          <p className="mb-2 mt-5 text-sm font-medium">Board finish</p>
          <div className="flex flex-wrap gap-2">
            {BOARDS.map((b) => (
              <Chip key={b} active={board === b} onClick={() => setBoard(b)}>{b}</Chip>
            ))}
          </div>
        </Step>

        <Step n={3} title="Your details">
          <div className="grid gap-3 sm:grid-cols-2">
            <input required name="name" placeholder="Full name" className={inputCls} autoComplete="name" />
            <input required name="phone" type="tel" placeholder="Phone / WhatsApp" className={inputCls} autoComplete="tel" pattern="[0-9+ -]{8,}" />
            <input name="email" type="email" placeholder="Email (optional)" className={`${inputCls} sm:col-span-2`} autoComplete="email" />
            <input name="deadline" type="date" aria-label="Needed by" className={inputCls} />
            <select name="occasion" className={inputCls} defaultValue="">
              <option value="" disabled>Occasion</option>
              <option>Birthday</option>
              <option>Anniversary</option>
              <option>Wedding</option>
              <option>Home décor</option>
              <option>Corporate gift</option>
            </select>
          </div>
        </Step>
      </div>

      <aside className="h-fit space-y-4 rounded-2xl bg-cocoa p-6 text-white shadow-card lg:sticky lg:top-24">
        <h2 className="font-serif text-xl font-bold">Your design summary</h2>
        <div className="overflow-hidden rounded-xl bg-white/10 p-3">
          {file ? (
            // eslint-disable-next-line @next/next/no-img-element -- local blob preview
            <img src={file.url} alt="Your reference" className="aspect-square w-full rounded-lg object-cover" />
          ) : (
            <StringArt design={base.design} title={`${base.label} sample`} className="w-full" />
          )}
          <p className="mt-2 text-center text-xs text-white/60">{file ? "Your reference image" : "Sample style — your preview will be custom"}</p>
        </div>
        <dl className="space-y-1.5 text-sm">
          {[
            ["Style", base.label],
            ["Size", size.label],
            ["Thread", thread],
            ["Board", board],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3">
              <dt className="text-white/60">{k}</dt>
              <dd className="text-right">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="flex items-baseline justify-between border-t border-white/15 pt-3">
          <span className="text-sm text-white/70">Estimated price</span>
          <span className="text-2xl font-bold text-gold">{formatPrice(size.price)}</span>
        </div>
        <button className={`${btnPrimary} w-full bg-brand-light hover:bg-brand`}>Request Free Preview</button>
        <p className="text-center text-xs text-white/60">No payment now — you only pay after approving the preview.</p>
      </aside>
    </form>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 flex items-center gap-3 font-semibold">
        <span className="grid size-7 place-items-center rounded-full bg-brand text-sm text-white">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-1.5 text-sm transition ${active ? "border-brand bg-brand text-white" : "border-peach-dark bg-white hover:border-brand"}`}
    >
      {children}
    </button>
  );
}
