import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { PhotoPlaceholder } from "@/components/Placeholder";
import { Price, TreatmentCard } from "@/components/TreatmentCard";
import { site } from "@/content/site";
import { getTreatment, treatments } from "@/content/treatments";
import Image from 'next/image';

export const dynamicParams = false;

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/treatments/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = getTreatment(slug);
  return t ? { title: t.name, description: t.blurb } : {};
}

export default async function TreatmentPage({ params }: PageProps<"/treatments/[slug]">) {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t) notFound();
  const others = treatments.filter((x) => x.slug !== t.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white">
        <div className="container-x grid items-center gap-12 pb-16 pt-10 md:grid-cols-[1.1fr_1fr] md:pt-14">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-ink-700/70">
              <Link href="/treatments/" className="hover:text-brand-700">Treatments</Link> <span aria-hidden>/</span> {t.short}
            </nav>
            <p className="mt-6 flex items-center gap-2 font-semibold text-brand-700">
              <Icon name={t.icon} className="size-5" /> {t.name}
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">{t.headline}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-700/85">{t.subcopy}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/contact/#enquiry" className="btn-primary px-7 py-3.5 text-base">{t.cta}</Link>
              <Price value={t.priceFrom} />
            </div>
          </div>
          
          <Image src="/images/treatment.jpg" alt='${t.short}' width={600} height={720} className="aspect-[4/3] rounded-[2rem] object-cover"></Image>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="font-display text-3xl font-bold">What it is</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-700/85">
              {t.page.overview.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
          <aside className="card h-fit p-7">
            <h2 className="text-lg font-bold">Who it&apos;s for</h2>
            <ul className="mt-4 space-y-3">
              {t.page.whoFor.map((w) => (
                <li key={w} className="flex gap-3 text-ink-800">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-500 text-ink-900">
                    <Icon name="check" className="size-3.5" />
                  </span>
                  {w}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="bg-ink-900 py-16 text-white md:py-20">
        <div className="container-x">
          <p className="eyebrow text-brand-400">Your journey</p>
          <h2 className="mt-3 font-display text-3xl font-bold">What to expect, step by step</h2>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]">
            {t.page.journey.map((s, n) => (
              <li key={s.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <span className="font-display text-3xl font-extrabold text-brand-400">{String(n + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {t.page.comparison && (
        <section className="py-16">
          <div className="container-x">
            <h2 className="font-display text-3xl font-bold">{t.page.comparison.caption}</h2>
            <div className="mt-8 overflow-x-auto rounded-3xl border border-ink-900/10">
              <table className="w-full min-w-[36rem] text-left text-sm">
                <thead className="bg-ink-50">
                  <tr>
                    <th className="p-4 font-semibold text-ink-700/70" scope="col"><span className="sr-only">Feature</span></th>
                    {t.page.comparison.columns.map((c) => <th key={c} scope="col" className="p-4 font-bold">{c}</th>)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-900/10">
                  {t.page.comparison.rows.map((r) => (
                    <tr key={r.label}>
                      <th scope="row" className="p-4 font-semibold text-ink-700/80">{r.label}</th>
                      {r.values.map((v, k) => <td key={k} className="p-4">{v}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-ink-700/60">A general guide only. Your dentist will advise which option suits you after an examination.</p>
          </div>
        </section>
      )}

      <section className="bg-sand-50 py-16">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold">Fees</h2>
            <p className="mt-4 leading-relaxed text-ink-700/85">
              Every case is different, so fees depend on your clinical assessment. After your examination, you&apos;ll receive a
              transparent, itemised breakdown of your treatment plan, and we&apos;ll discuss payment or corporate panel options
              privately before any procedure begins.
            </p>
            {site.showPrices && <div className="mt-4"><Price value={t.priceFrom} /></div>}
            <Link href="/contact/#enquiry" className="btn-dark mt-6">{t.cta}</Link>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold">FAQ</h2>
            <div className="mt-6"><Faq items={t.page.faq} /></div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <h2 className="font-display text-2xl font-bold">Other treatments</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {others.map((o) => <TreatmentCard key={o.slug} t={o} />)}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
