import Image from "next/image";
import { branches } from "@/content/site";
import type { Dentist } from "@/content/dentists";
import { Icon } from "./Icon";
import { PhotoPlaceholder, Todo } from "./Placeholder";

export function DentistCard({ d, detailed = false }: { d: Dentist; detailed?: boolean }) {
  return (
    <article className="card flex flex-col overflow-hidden">
      {d.photo ? (
        <Image src={d.photo} alt={d.name} width={600} height={720} className="aspect-[5/6] w-full object-fill" />
      ) : (
        <PhotoPlaceholder label="Dentist portrait" tone="sand" className="aspect-[5/6]" />
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
          {d.role}
          {d.specialist && <span className="ml-2 rounded-full bg-brand-50 px-2 py-0.5 normal-case tracking-normal">MDC Specialist</span>}
        </p>
        <h3 className="mt-1 text-xl font-bold">{d.name}</h3>
        <p className="mt-1 text-sm text-ink-700/70">{d.focus}</p>
        {detailed && (
          <>
            <p className="mt-3 text-sm text-ink-700/70">{d.qualifications}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-800">{d.bio}</p>
            <p className="mt-4 flex items-start gap-2 text-sm text-ink-700/80">
              <Icon name="pin" className="size-4 shrink-0 translate-y-0.5 text-brand-700" />
              {d.branches.map((id) => branches.find((b) => b.id === id)?.name).join(" · ")}
            </p>
          </>
        )}
        {d.quote && (
          <blockquote className="mt-4 flex gap-2 border-t border-ink-900/10 pt-4 text-sm italic text-ink-700/80">
            <Icon name="quote" className="size-5 shrink-0 text-brand-500" />
            {d.quote}
          </blockquote>
        )}
      </div>
    </article>
  );
}
