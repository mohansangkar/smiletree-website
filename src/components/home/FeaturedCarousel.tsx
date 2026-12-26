"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { featuredTreatments } from "@/content/treatments";
import { Icon } from "../Icon";
import { PhotoPlaceholder } from "../Placeholder";

export function FeaturedCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = featuredTreatments.length;
  const t = featuredTreatments[i];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((x) => (x + 1) % n), 7000);
    return () => clearInterval(id);
  }, [paused, n]);

  return (
    <section className="py-20 md:py-28" aria-roledescription="carousel" aria-label="Featured treatments">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Featured treatments</p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Our specialities</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setI((i - 1 + n) % n)} className="grid size-11 place-items-center rounded-full border border-ink-900/15 hover:border-brand-500" aria-label="Previous treatment">
              <Icon name="arrow" className="size-5 rotate-180" />
            </button>
            <button onClick={() => setI((i + 1) % n)} className="grid size-11 place-items-center rounded-full border border-ink-900/15 hover:border-brand-500" aria-label="Next treatment">
              <Icon name="arrow" className="size-5" />
            </button>
          </div>
        </div>

        <div
          className="mt-10 grid overflow-hidden rounded-[2rem] bg-ink-900 text-white md:grid-cols-[1.15fr_1fr]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div key={t.slug} className="animate-fade-up flex flex-col justify-center p-8 sm:p-12">
            <p className="flex items-center gap-2 text-sm font-semibold text-brand-400">
              <Icon name={t.icon} className="size-5" /> {t.name}
            </p>
            <h3 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">{t.headline}</h3>
            <p className="mt-5 line-clamp-5 leading-relaxed text-white/70">{t.subcopy}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact/#enquiry" className="btn-primary">{t.cta}</Link>
              <Link href={`/treatments/${t.slug}/`} className="btn border border-white/20 text-white hover:border-white/50">
                Learn more
              </Link>
            </div>
          </div>
          {t.image ? (
            <div key={`p${t.slug}`} className="relative min-h-64 md:min-h-full">
              <Image
                src={t.image}
                alt={t.name}
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="animate-fade-up object-cover"
              />
            </div>
          ) : (
            <PhotoPlaceholder key={`p${t.slug}`} label={`${t.short} visual`} tone="ink" className="min-h-64 md:min-h-full" />
          )}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {featuredTreatments.map((f, n2) => (
            <button
              key={f.slug}
              onClick={() => setI(n2)}
              aria-current={n2 === i}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                n2 === i ? "bg-brand-500 text-ink-900" : "bg-ink-50 text-ink-700 hover:bg-brand-50"
              }`}
            >
              {f.short}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
