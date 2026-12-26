import { site } from "@/content/site";
import { Todo } from "../Placeholder";

export function TrustBar() {
  return (
    <section aria-label="SmileTree in numbers" className="bg-ink-900">
      <div className="container-x grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {site.stats.map((s) => (
          <div key={s.label} className="flex items-baseline justify-center gap-3 py-7 sm:flex-col sm:items-center sm:gap-1">
            <span className="font-display text-4xl font-extrabold text-white">
              {s.placeholder ? <Todo>{s.value}</Todo> : s.value}
              <span className="ml-1 text-2xl text-brand-400">{s.suffix}</span>
            </span>
            <span className="text-sm text-white/60">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
