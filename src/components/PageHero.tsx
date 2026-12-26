export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: string; text?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white">
      <div aria-hidden className="absolute -right-32 -top-32 size-96 rounded-full bg-brand-100/70 blur-3xl" />
      <div className="container-x relative pb-14 pt-12 md:pb-20 md:pt-16">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-700/80">{text}</p>}
        {children}
      </div>
    </section>
  );
}
