import Link from "next/link";
import { site } from "@/content/site";
import type { Treatment } from "@/content/treatments";
import { Icon } from "./Icon";
import { Todo } from "./Placeholder";

export function Price({ value }: { value: number | null }) {
  if (!site.showPrices) return null;
  return (
    <p className="text-sm text-ink-700/70">
      From{" "}
      <span className="font-bold text-ink-900">
        {value == null ? <Todo>RM X</Todo> : `RM ${value.toLocaleString("en-MY")}`}
      </span>
    </p>
  );
}

export function TreatmentCard({ t }: { t: Treatment }) {
  return (
    <Link
      href={`/treatments/${t.slug}/`}
      className="card group flex flex-col p-6 transition hover:-translate-y-0.5 hover:border-brand-500/40"
    >
      <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-500 group-hover:text-ink-900">
        <Icon name={t.icon} />
      </span>
      <span className="mt-5 text-xs font-semibold uppercase tracking-wider text-ink-700/60">{t.category}</span>
      <h3 className="mt-1 text-lg font-bold leading-snug">{t.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-700/80">{t.blurb}</p>
      <div className="mt-5 flex items-center justify-between">
        <Price value={t.priceFrom} />
        <span className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
          Learn more <Icon name="arrow" className="size-4 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
