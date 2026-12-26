import type { Metadata } from "next";
import { Branches } from "@/components/Branches";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { site, whatsappLink } from "@/content/site";
import { EnquiryForm } from "./EnquiryForm";

export const metadata: Metadata = { title: "Contact us" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We're here to help"
        text="Send us an enquiry, WhatsApp your nearest branch, or drop by. We'll get back to you as soon as we can during opening hours."
      />
      <section id="enquiry" className="scroll-mt-24 pb-16">
        <div className="container-x grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="card p-6 sm:p-10">
            <h2 className="font-display text-2xl font-bold">Book a free consult</h2>
            <p className="mt-2 text-ink-700/75">Fill in your details and we&apos;ll contact you to confirm a time.</p>
            <EnquiryForm />
          </div>
          <aside className="space-y-4">
            {[
              { icon: "whatsapp", label: "WhatsApp", value: site.contact.whatsapp.replace(/^60/, "+60 "), href: whatsappLink(site.contact.whatsapp) },
              { icon: "phone", label: "Call us", value: site.contact.phone, href: `tel:${site.contact.phone.replace(/\s/g, "")}` },
              { icon: "mail", label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
            ].map((c) => (
              <a key={c.label} href={c.href} className="card flex items-center gap-4 p-5 transition hover:border-brand-500/50">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                  <Icon name={c.icon as "phone"} />
                </span>
                <span>
                  <span className="block text-sm text-ink-700/60">{c.label}</span>
                  <span className="font-semibold">{c.value}</span>
                </span>
              </a>
            ))}
            <div className="rounded-3xl bg-ink-900 p-6 text-white">
              <h2 className="font-bold">Dental emergency?</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Call or WhatsApp your nearest branch straight away. Outside opening hours, please go to the nearest hospital emergency department.
              </p>
            </div>
          </aside>
        </div>
      </section>
      <section className="bg-ink-50 py-16 md:py-24">
        <div className="container-x">
          <h2 className="font-display text-3xl font-bold">Our branches</h2>
          <div className="mt-10"><Branches /></div>
        </div>
      </section>
    </>
  );
}
