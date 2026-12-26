"use client";

import Link from "next/link";
import { useState } from "react";
import { q1, q2, q3, q4, q5, quizDisclaimer } from "@/content/quiz";
import { branches, site, whatsappLink } from "@/content/site";
import { getTreatment } from "@/content/treatments";
import { Icon } from "../Icon";

type Answers = { q1?: string; q2?: string; result?: string; q3?: string; q4?: string; q5?: string };

const TOTAL = 5;

export function Quiz() {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Answers>({});

  const reset = () => {
    setA({});
    setStep(0);
  };

  let question = "";
  let options: { id: string; label: string }[] = [];
  let pick: (id: string) => void = () => {};

  if (step === 0) {
    question = q1.question;
    options = q1.options;
    pick = (id) => { setA({ q1: id }); setStep(1); };
  } else if (step === 1 && a.q1) {
    const q = q2[a.q1];
    question = q.question;
    options = q.options;
    pick = (id) => {
      const opt = q.options.find((o) => o.id === id)!;
      setA({ ...a, q2: id, result: opt.result });
      setStep(2);
    };
  } else if (step === 2) {
    question = q3.question;
    options = q3.options;
    pick = (id) => { setA({ ...a, q3: id }); setStep(3); };
  } else if (step === 3) {
    question = q4.question;
    options = q4.options;
    pick = (id) => { setA({ ...a, q4: id }); setStep(4); };
  } else if (step === 4) {
    question = q5.question;
    options = q5.options;
    pick = (id) => { setA({ ...a, q5: id }); setStep(5); };
  }

  const selected = [a.q1, a.q2, a.q3, a.q4, a.q5][step];

  return (
    <section id="quiz" className="scroll-mt-20 bg-ink-50 py-20 md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Find your treatment</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Not sure where to start?</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-700/80">
            Answer five quick questions and we&apos;ll suggest the treatment that best matches your
            goals. It takes less than a minute.
          </p>
          <p className="mt-6 flex gap-3 rounded-2xl bg-white/70 p-4 text-sm text-ink-700/80">
            <Icon name="shield" className="size-5 shrink-0 text-brand-700" />
            {quizDisclaimer}
          </p>
        </div>

        <div className="card p-6 sm:p-10">
          {step < TOTAL ? (
            <div key={step} className="animate-fade-up">
              <div className="flex items-center justify-between text-sm font-semibold text-ink-700/70">
                <span>Question {step + 1} of {TOTAL}</span>
                {step > 0 && (
                  <button onClick={() => setStep(step - 1)} className="inline-flex items-center gap-1 hover:text-brand-700">
                    <Icon name="arrow" className="size-4 rotate-180" /> Back
                  </button>
                )}
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink-100">
                <div className="h-full rounded-full bg-brand-500 transition-all" style={{ width: `${((step + 1) / TOTAL) * 100}%` }} />
              </div>
              <h3 className="mt-8 text-2xl font-bold leading-snug">{question}</h3>
              <ul className="mt-6 space-y-3">
                {options.map((o) => (
                  <li key={o.id}>
                    <button
                      onClick={() => pick(o.id)}
                      className={`flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left font-medium transition hover:border-brand-500 hover:bg-brand-50 ${
                        selected === o.id ? "border-brand-500 bg-brand-50" : "border-ink-900/10"
                      }`}
                    >
                      <span className="grid size-6 shrink-0 place-items-center rounded-full border-2 border-brand-500">
                        {selected === o.id && <span className="size-2.5 rounded-full bg-brand-500" />}
                      </span>
                      {o.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <Result a={a} onReset={reset} />
          )}
        </div>
      </div>
    </section>
  );
}

function Result({ a, onReset }: { a: Answers; onReset: () => void }) {
  const t = getTreatment(a.result!)!;
  const timing = q3.options.find((o) => o.id === a.q3);
  const pref = q4.options.find((o) => o.id === a.q4);
  const branch = q5.options.find((o) => o.id === a.q5);
  const branchData = branches.find((b) => b.id === a.q5);

  const message =
    `Hi SmileTree, I took the treatment quiz on your website.\n` +
    `Suggested treatment: ${t.name}\n` +
    `Timing: ${timing?.label}\n` +
    `What matters most: ${pref?.label}\n` +
    `Preferred branch: ${branch?.label}`;

  return (
    <div className="animate-fade-up">
      <p className="eyebrow">Your suggested treatment</p>
      <div className="mt-4 flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-2xl bg-brand-500 text-ink-900">
          <Icon name={t.icon} />
        </span>
        <p className="text-lg font-bold">{t.name}</p>
      </div>
      <h3 className="mt-5 font-display text-2xl font-bold leading-snug">{t.headline}</h3>
      <p className="mt-3 leading-relaxed text-ink-700/80">{t.subcopy}</p>
      <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
        {[timing?.badge, pref?.badge, branch?.badge].filter(Boolean).map((b) => (
          <span key={b} className="rounded-full bg-ink-50 px-3 py-1.5 text-ink-800">{b}</span>
        ))}
      </div>
      <div className="mt-7 flex flex-wrap gap-3">
        <a
          href={whatsappLink(branchData?.whatsapp ?? site.contact.whatsapp, message)}
          target="_blank"
          rel="noopener"
          className="btn-primary"
        >
          <Icon name="whatsapp" className="size-4" /> {t.cta}
        </a>
        <Link href={`/treatments/${t.slug}/`} className="btn-ghost">About this treatment</Link>
      </div>
      <p className="mt-6 border-t border-ink-900/10 pt-4 text-xs leading-relaxed text-ink-700/70">{quizDisclaimer}</p>
      <button onClick={onReset} className="mt-4 text-sm font-semibold text-brand-700 hover:underline">
        Start again
      </button>
    </div>
  );
}
