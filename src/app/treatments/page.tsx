import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { TreatmentCard } from "@/components/TreatmentCard";
import { treatments } from "@/content/treatments";

export const metadata: Metadata = { title: "Treatments" };

export default function TreatmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Treatments"
        title="Comprehensive care under one roof"
        text="From routine six-month scaling to full-arch dental implants, our multidisciplinary team plans every treatment with modern diagnostics and explains every option before you decide."
      >
        <Link href="/#quiz" className="btn-primary mt-8">Not sure? Take the 1-minute quiz</Link>
      </PageHero>
      <section className="pb-8">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((t) => <TreatmentCard key={t.slug} t={t} />)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
