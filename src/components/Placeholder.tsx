import { site } from "@/content/site";
import { Icon } from "./Icon";

/** Marks content that still needs real information from the clinic. */
export function Todo({ children }: { children: React.ReactNode }) {
  if (!site.highlightPlaceholders) return <>{children}</>;
  return (
    <span className="rounded bg-amber-100/70 px-1 outline outline-1 outline-dashed outline-amber-500/70" title="Placeholder: to be confirmed by the clinic">
      {children}
    </span>
  );
}

/** Stand-in for a photo, until the clinic supplies real images. */
export function PhotoPlaceholder({
  label,
  className = "",
  tone = "brand",
}: {
  label: string;
  className?: string;
  tone?: "brand" | "ink" | "sand";
}) {
  const tones = {
    brand: "from-brand-100 via-brand-50 to-white text-brand-700",
    ink: "from-ink-800 via-ink-900 to-ink-950 text-white/70",
    sand: "from-ink-50 via-sand-50 to-brand-50 text-ink-700",
  };
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${label}`}
      className={`relative overflow-hidden bg-gradient-to-br ${tones[tone]} ${className}`}
    >
      <svg className="absolute inset-0 h-full w-full opacity-[0.08]" aria-hidden="true">
        <defs>
          <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.6" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
        <Icon name="tooth" className="size-10 opacity-60" />
        <span className="text-xs font-semibold uppercase tracking-widest opacity-80">{label}</span>
        {site.highlightPlaceholders && (
          <span className="rounded-full bg-white/70 px-2 py-0.5 text-[10px] font-semibold text-ink-700">
            Photo placeholder
          </span>
        )}
      </div>
    </div>
  );
}
