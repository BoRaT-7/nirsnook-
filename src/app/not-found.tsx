import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StringArt } from "@/components/StringArt";
import { btnPrimary } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="bg-paper">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-16 text-center">
        <StringArt design="moon" className="w-48 rotate-[-4deg] drop-shadow-[0_20px_20px_rgba(60,30,10,0.35)]" />
        <h1 className="mt-8 font-serif text-4xl font-bold">Lost the thread?</h1>
        <p className="mt-2 text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <Link href="/shop" className={`${btnPrimary} mt-6`}>
          Back to the shop <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}
