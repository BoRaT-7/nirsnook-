import Link from "next/link";
import { Truck } from "lucide-react";
import { SOCIALS } from "@/components/Brand";

export function TopBar() {
  return (
    <div className="bg-cocoa text-[12px] text-white/90">
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 lg:px-6">
        <p className="flex items-center gap-2 truncate">
          <Truck className="size-4 shrink-0 text-gold" />
          Free Shipping on orders over ৳2000
        </p>
        <div className="flex items-center gap-4">
          <nav className="hidden items-center gap-2 sm:flex" aria-label="Utility">
            <Link href="/track-order" className="hover:text-gold">Track Order</Link>
            <span className="text-white/40">|</span>
            <Link href="/faq" className="hover:text-gold">Help</Link>
            <span className="text-white/40">|</span>
            <Link href="/contact" className="hover:text-gold">Contact</Link>
          </nav>
          <div className="flex items-center gap-3">
            {SOCIALS.map(({ name, href, Icon }) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} className="hover:text-gold">
                <Icon className="size-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
