import Image from "next/image";
import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="SmileTree Dental Clinic home">
      <Image
        src="/logo-mark.png"
        alt=""
        width={330}
        height={320}
        className={`h-10 w-auto ${light ? "brightness-0 invert" : ""}`}
        priority
      />
      <span className="leading-none">
        <span className={`font-display text-[1.55rem] font-black tracking-tight ${light ? "text-white" : "text-ink-900"}`}>
          Smile<span className="text-logo-accent">Tree</span>
        </span>
        <span className={`block text-[0.62rem] font-semibold uppercase tracking-[0.28em] ${light ? "text-white/60" : "text-ink-700/70"}`}>
          Dental Clinic
        </span>
      </span>
    </Link>
  );
}
