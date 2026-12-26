import Link from "next/link";
import { branches, nav, site } from "@/content/site";
import { treatments } from "@/content/treatments";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { Todo } from "./Placeholder";

export function Footer() {
  return (
    <footer className="bg-ink-900 text-white/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            Rooted in gentle care, built for lifelong smiles. Modern dentistry with an unhurried,
            patient-first approach.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold text-white">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-brand-400">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold text-white">Treatments</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {treatments.slice(0, 7).map((t) => (
              <li key={t.slug}>
                <Link href={`/treatments/${t.slug}/`} className="hover:text-brand-400">{t.short}</Link>
              </li>
            ))}
            <li>
              <Link href="/treatments/" className="font-semibold text-brand-400">All treatments →</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold text-white">Our branches</h2>
          <ul className="mt-4 space-y-4 text-sm">
            {branches.map((b) => (
              <li key={b.id}>
                <a href={b.mapLink} target="_blank" rel="noopener noreferrer" className="flex gap-3">
                  <Icon name="pin" className="mt-0.5 size-5 shrink-0 text-brand-400" />
                  <span>
                    <span className="block font-semibold text-white">{b.name}</span>
                    <span className="text-white/60">{b.area}</span>
                  </span>
                </a>
              </li>
            ))}
            <li className="flex gap-3">
              <a href={`tel:${site.contact.phone.replace(/[^\d+]/g, "")}`} className="flex gap-3">
                <Icon name="phone" className="mt-0.5 size-5 shrink-0 text-brand-400" />
                <span>{site.contact.phone}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="max-w-xl md:text-right">
            Information on this website is for general education and does not replace a clinical
            examination. Treatment suitability and outcomes vary between individuals.
          </p>
        </div>
      </div>
    </footer>
  );
}
