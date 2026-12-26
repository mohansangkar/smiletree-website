"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <header
      className={`sticky top-0 z-50 transition ${
        scrolled || open ? "bg-white/95 shadow-[0_1px_0_color-mix(in_srgb,var(--color-ink-900)_8%,transparent)] backdrop-blur" : "bg-white/0"
      }`}
    >
      <div className="container-x flex h-18 items-center justify-between gap-6 py-3">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                isActive(item.href) ? "bg-brand-50 text-brand-700" : "text-ink-800 hover:text-brand-700"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <Link href="/contact/#enquiry" className="btn-primary">
            Book Free Consult
          </Link>
        </div>
        <button
          className="grid size-11 place-items-center rounded-full border border-ink-900/10 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <Icon name={open ? "close" : "menu"} className="size-5" />
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" className="container-x pb-6 md:hidden" aria-label="Mobile">
          <ul className="flex flex-col gap-1 border-t border-ink-900/10 pt-4">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl px-4 py-3 font-semibold ${
                    isActive(item.href) ? "bg-brand-50 text-brand-700" : "text-ink-800"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact/#enquiry" onClick={() => setOpen(false)} className="btn-primary mt-4 w-full">
            Book Free Consult
          </Link>
        </nav>
      )}
    </header>
  );
}
