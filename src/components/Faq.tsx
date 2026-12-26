import { Icon } from "./Icon";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-ink-900/10 rounded-3xl border border-ink-900/10 bg-white">
      {items.map((f) => (
        <details key={f.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
            {f.q}
            <Icon name="chevron" className="size-5 shrink-0 text-brand-700 transition group-open:rotate-180" />
          </summary>
          <p className="mt-3 leading-relaxed text-ink-700/80">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
