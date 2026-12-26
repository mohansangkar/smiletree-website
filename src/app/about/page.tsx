import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { PhotoPlaceholder } from "@/components/Placeholder";
import { site } from "@/content/site";
import Image from 'next/image'

export const metadata: Metadata = { title: "About us" };

const difference = [
  { icon: "sterile", title: "Standardized Clinical Excellence", text: "Every branch follows strict hospital-grade sterilization protocols, digital record-keeping, and evidence-based treatment planning." },
  { icon: "receipt", title: "Transparent, No-Surprise Care", text: "Before any procedure begins, your dentist walks you through your digital scans, explains all suitable options, and provides an itemized fee breakdown." },
  { icon: "scan", title: "Modern Technology, Gentler Visits", text: "Low-radiation digital X-rays, 3D CBCT imaging, and intraoral scanners (no messy dental molds) make visits faster, more accurate, and more comfortable." },
  { icon: "layers", title: "Comprehensive Care Under One Roof", text: "From pediatric check-ups and clear aligners to impacted wisdom tooth surgery and All-on-4 dental implants, our multidisciplinary team collaborates to keep your oral health on track." },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SmileTree"
        title="Rooted in Gentle Care, Built for Lifelong Smiles."
        text="Across every SmileTree Dental Clinic branch, we combine modern clinical standards with an unhurried, patient-first approach—making quality dental care accessible, transparent, and comfortable for every generation."
      />

      <section className="py-16 md:py-24">
        <div className="container-x grid items-center gap-12 md:grid-cols-2">
          <Image src="/images/clinicwaitingroom.webp" alt="Our story" width={600} height={720} className="aspect-[4/3] rounded-[2rem] object-cover"></Image>
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">A dentist visit that feels different</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-700/85">
              <p>
                Visiting the dentist shouldn&apos;t feel intimidating, rushed, or confusing. SmileTree Dental Clinic was founded with a simple
                mission: to create a dental network where patients feel genuinely listened to, well-informed, and completely at ease from the
                moment they walk through the door.
              </p>
              <p>
                What started as a commitment to honest, gentle community dentistry has grown into a trusted multi-branch network. By uniting
                experienced clinicians under a single standardized support system, every SmileTree branch delivers the same high level of
                hygiene, diagnostic technology, and warm hospitality—whether you&apos;re coming in for a routine six-month scaling or a
                full-arch restoration.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink-900 py-16 text-white md:py-24">
        <div className="container-x">
          <p className="eyebrow text-brand-400">The SmileTree difference</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold sm:text-4xl">What you can expect at every branch</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {difference.map((d) => (
              <div key={d.title} className="rounded-3xl border border-white/10 bg-white/5 p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-500 text-ink-900"><Icon name={d.icon} /></span>
                <h3 className="mt-5 text-lg font-bold">{d.title}</h3>
                <p className="mt-2 leading-relaxed text-white/70">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-x grid items-center gap-12 md:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow">Our promise to you</p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Healthy roots, lasting confidence</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-700/85">
              Just like a strong tree relies on healthy roots, lasting confidence begins with a healthy foundation. At SmileTree, we never push
              unnecessary treatments. Instead, we focus on preventive education, conservative dentistry, and personalized care plans tailored to
              your comfort, schedule, and budget.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-4">
              {site.stats.slice(0, 2).map((s) => (
                <div key={s.label} className="rounded-2xl bg-brand-50 p-5">
                  <dt className="text-sm text-ink-700/70">{s.label}</dt>
                  <dd className="font-display text-3xl font-extrabold">{s.value} <span className="text-lg text-brand-700">{s.suffix}</span></dd>
                </div>
              ))}
            </dl>
          </div>
          <Image src="/images/dentistteam.webp" alt="Our team" width={600} height={720} loading="lazy" className="aspect-[4/3] rounded-[2rem] object-cover"></Image>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
