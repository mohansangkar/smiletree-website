import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { DentistCard } from "@/components/DentistCard";
import { Faq } from "@/components/Faq";
import { FeaturedCarousel } from "@/components/home/FeaturedCarousel";
import { Hero } from "@/components/home/Hero";
import { Quiz } from "@/components/home/Quiz";
import { TrustBar } from "@/components/home/TrustBar";
import { Branches } from "@/components/Branches";
import { Icon } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";
import { TreatmentCard } from "@/components/TreatmentCard";
import { dentists } from "@/content/dentists";
import { faqs, reviews, why } from "@/content/home";
import { treatments } from "@/content/treatments";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <FeaturedCarousel />

      {/* Treatment grid */}
      <section className="bg-sand-50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Treatments"
            title="Comprehensive care under one roof"
            text="From routine check-ups to complex surgery, every treatment starts with a clear explanation of your options."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {treatments.map((t) => <TreatmentCard key={t.slug} t={t} />)}
          </div>
        </div>
      </section>

      <Quiz />

      {/* Why SmileTree */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Why SmileTree" title={why.headline} text={why.subcopy} />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {why.reasons.map((r, n) => (
              <article key={r.title} className={`card p-7 ${n === 0 ? "lg:row-span-2 lg:bg-ink-900 lg:text-white" : ""}`}>
                <span className={`grid size-12 place-items-center rounded-2xl ${n === 0 ? "bg-brand-500 text-ink-900" : "bg-brand-50 text-brand-700"}`}>
                  <Icon name={r.icon} />
                </span>
                <h3 className="mt-5 text-lg font-bold">{r.title}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${n === 0 ? "text-ink-700/80 lg:text-white/70 lg:text-base" : "text-ink-700/80"}`}>{r.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dentists preview */}
      <section className="bg-brand-50/60 py-20 md:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Meet the dentists" title="Dentistry is our profession, but people are our focus." />
            <Link href="/dentists/" className="btn-ghost">Meet the whole team <Icon name="arrow" className="size-4" /></Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dentists.filter((d) => d.featured).slice(0, 3).map((d) => <DentistCard key={d.id} d={d} />)}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Patient reviews" title="Kind words from our patients" center />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {reviews.map((r, n) => (
              <figure key={n} className="card flex flex-col p-7">
                <div className="flex gap-0.5 text-brand-500" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: r.rating }).map((_, k) => <Icon key={k} name="star" className="size-5 fill-current" />)}
                </div>
                <blockquote className="mt-4 flex-1 leading-relaxed text-ink-800">{r.text}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-ink-900/10 pt-4 text-sm">
                  <span className="grid size-10 place-items-center rounded-full bg-ink-50 text-ink-700"><Icon name="user" className="size-5" /></span>
                  <span>
                    <span className="block font-semibold">{r.name}</span>
                    <span className="text-ink-700/60">{r.source}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Branches */}
      <section className="bg-ink-50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Our branches" title="Two branches, one standard of care" text="Every SmileTree branch follows the same hygiene, diagnostic and treatment-planning standards." />
          <div className="mt-12"><Branches /></div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="FAQ" title="Questions patients often ask" text="Can't find your answer? WhatsApp or call your nearest branch." />
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
