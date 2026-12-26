import Link from "next/link";
import { site, whatsappLink } from "@/content/site";
import { Icon } from "./Icon";

export function CtaBand({ title = "Ready when you are.", text = "Book a consultation and we'll walk you through every option, with an itemised fee before any treatment begins." }: { title?: string; text?: string }) {
  return (
    <section className="container-x py-20">
      <div className="relative overflow-hidden rounded-[2rem] bg-brand-500 px-8 py-14 text-ink-900 sm:px-14">
        <div aria-hidden className="absolute -right-20 -top-20 size-72 rounded-full bg-white/25" />
        <div aria-hidden className="absolute -bottom-24 right-40 size-56 rounded-full bg-ink-900/10" />
        <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">{title}</h2>
            <p className="mt-3 text-lg text-ink-900/75">{text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact/#enquiry" className="btn-dark px-7 py-3.5 text-base">Book Free Consult</Link>
            <a href={whatsappLink(site.contact.whatsapp)} target="_blank" rel="noopener" className="btn border border-ink-900/25 px-7 py-3.5 text-base hover:bg-white/30">
              <Icon name="whatsapp" className="size-5" /> WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
