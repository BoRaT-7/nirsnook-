import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/ui";
import { SOCIALS } from "@/components/Brand";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = { title: "Contact" };

const INFO = [
  { Icon: MapPin, title: "Studio", text: "House 12, Road 5, Dhanmondi, Dhaka 1205" },
  { Icon: Phone, title: "Phone / WhatsApp", text: "+880 1700-000000" },
  { Icon: Mail, title: "Email", text: "hello@stringart.example" },
  { Icon: Clock, title: "Hours", text: "Sat – Thu, 10am – 8pm" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero title="Get in Touch" subtitle="Questions about an order, a custom idea, or bulk gifting? We'd love to hear from you." crumbs={[{ label: "Contact" }]} />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[1fr_1.4fr] lg:px-6">
        <div className="space-y-4">
          {INFO.map(({ Icon, title, text }) => (
            <div key={title} className="flex gap-4 rounded-2xl bg-white p-5 shadow-soft">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-peach text-brand">
                <Icon className="size-5" />
              </span>
              <div>
                <p className="font-semibold">{title}</p>
                <p className="text-sm text-muted">{text}</p>
              </div>
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            {SOCIALS.map(({ name, href, Icon }) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} className="grid size-10 place-items-center rounded-full bg-cocoa text-white hover:bg-brand">
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <ContactForm />
      </div>
    </>
  );
}
