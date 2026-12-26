import { branches, mapEmbedUrl, whatsappLink } from "@/content/site";
import { Icon } from "./Icon";
import { Todo } from "./Placeholder";

export function Branches() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {branches.map((b) => (
        <article key={b.id} id={b.id} className="card overflow-hidden">
          <iframe
            title={`Map of ${b.name}`}
            src={mapEmbedUrl(b.mapQuery)}
            className="h-64 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="p-6">
            <h3 className="text-xl font-bold">{b.name}</h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-800">
              <li className="flex gap-3">
                <Icon name="pin" className="size-5 shrink-0 text-brand-700" />
                {b.placeholder ? <Todo>{b.address}</Todo> : b.address}
              </li>
              <li className="flex gap-3">
                <Icon name="phone" className="size-5 shrink-0 text-brand-700" />
                {b.placeholder ? <Todo>{b.phone}</Todo> : <a href={`tel:${b.phone.replace(/\s/g, "")}`}>{b.phone}</a>}
              </li>
              <li className="flex gap-3">
                <Icon name="clock" className="size-5 shrink-0 text-brand-700" />
                <span className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                  {b.hours.map((h) => (
                    <span key={h.days} className="contents">
                      <span className="text-ink-700/70">{h.days}</span>
                      <span>{b.placeholder ? <Todo>{h.time}</Todo> : h.time}</span>
                    </span>
                  ))}
                </span>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={whatsappLink(b.whatsapp, `Hi ${b.name}, I'd like to make an appointment.`)} className="btn-primary" target="_blank" rel="noopener">
                <Icon name="whatsapp" className="size-4" /> WhatsApp
              </a>
              <a href={b.mapLink} className="btn-ghost" target="_blank" rel="noopener">
                <Icon name="pin" className="size-4" /> Directions
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
