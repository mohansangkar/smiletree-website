"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { heroLines } from "@/content/home";
import { site } from "@/content/site";
import { Icon } from "../Icon";
import { PhotoPlaceholder } from "../Placeholder";
import Image from 'next/image'

export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % heroLines.length), 4500);
    return () => clearInterval(t);
  }, [paused]);

  const line = heroLines[i];

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute -right-40 -top-40 size-[34rem] rounded-full bg-brand-100/60 blur-3xl" />
      <div aria-hidden className="absolute -left-32 bottom-0 size-80 rounded-full bg-ink-100/70 blur-3xl" />
      <div className="container-x relative grid items-center gap-12 pb-16 pt-10 md:grid-cols-[1.1fr_1fr] md:pb-24 md:pt-16">
        <div>
          <p className="eyebrow">{site.name}</p>
          <h1 className="mt-4 font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-ink-900 sm:text-6xl lg:text-7xl">
            Smile with <span className="text-brand-600">Confidence</span>
          </h1>
          <div
            className="mt-6 min-h-[6.5rem] max-w-xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            aria-live="polite"
          >
            <p key={i} className="animate-fade-up text-xl leading-relaxed text-ink-800 sm:text-2xl">
              {line.text}
            </p>
            <Link
              key={`l${i}`}
              href={line.href}
              className="animate-fade-up mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
            >
              {line.topic} <Icon name="arrow" className="size-4" />
            </Link>
          </div>
          <div className="mt-6 flex gap-1.5" role="tablist" aria-label="Headlines">
            {heroLines.map((l, n) => (
              <button
                key={n}
                role="tab"
                aria-selected={n === i}
                aria-label={l.topic}
                onClick={() => setI(n)}
                className={`h-1.5 rounded-full transition-all ${n === i ? "w-8 bg-brand-500" : "w-3 bg-ink-900/15 hover:bg-ink-900/30"}`}
              />
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact/#enquiry" className="btn-primary px-7 py-3.5 text-base">
              Book Free Consult
            </Link>
            <Link href="/#quiz" className="btn-ghost px-7 py-3.5 text-base">
              Find your treatment
            </Link>
          </div>
        </div>
        <div className="relative">
          <Image src="/images/patientwithdentist.webp" alt="Happy patient with dentist" width={600} height={720} loading="eager" fetchPriority="high" className="aspect-[4/5] rounded-[2.5rem] shadow-xl object-cover"></Image>
          <div className="card absolute -bottom-6 -left-4 flex items-center gap-3 px-5 py-4 sm:-left-10">
            <span className="grid size-11 place-items-center rounded-full bg-brand-500 text-ink-900">
              <Icon name="check" className="size-6" />
            </span>
            <span className="text-sm">
              <span className="block font-bold">Itemised fees, upfront</span>
              <span className="text-ink-700/70">No surprises before treatment</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
