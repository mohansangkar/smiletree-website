import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { DentistCard } from "@/components/DentistCard";
import { PageHero } from "@/components/PageHero";
import { dentists } from "@/content/dentists";

export const metadata: Metadata = { title: "Our dentists" };

export default function DentistsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our dentists"
        title="Dentistry is our profession, but people are our focus."
        text="Our multidisciplinary team works together across specialities, so your care stays seamless and well-coordinated at every SmileTree branch."
      />
      <section className="pb-8">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dentists.map((d) => <DentistCard key={d.id} d={d} detailed />)}
        </div>
      </section>
      <CtaBand title="Find the right dentist for you" text="Tell us what you need and we'll match you with the right member of our team at your preferred branch." />
    </>
  );
}
