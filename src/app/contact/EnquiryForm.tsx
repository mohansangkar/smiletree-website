"use client";

import { useState } from "react";
import { branches, site, whatsappLink } from "@/content/site";
import { treatments } from "@/content/treatments";

/**
 * Static-site version: the enquiry is sent as a pre-filled WhatsApp message
 * to the chosen branch. When the clinic system is built, replace `onSubmit`
 * with a call to the booking API.
 */
export function EnquiryForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const branch = branches.find((b) => b.id === f.get("branch"));
    const text =
      `Hi SmileTree, I'd like to book a consultation.\n` +
      `Name: ${f.get("name")}\n` +
      `Phone: ${f.get("phone")}\n` +
      (f.get("email") ? `Email: ${f.get("email")}\n` : "") +
      `Branch: ${branch?.name ?? "Any branch"}\n` +
      `Interested in: ${f.get("treatment")}\n` +
      (f.get("date") ? `Preferred date: ${f.get("date")}\n` : "") +
      (f.get("message") ? `Message: ${f.get("message")}` : "");
    window.open(whatsappLink(branch?.whatsapp ?? site.contact.whatsapp, text), "_blank", "noopener");
    setSent(true);
  }

  const field = "mt-1.5 w-full rounded-xl border border-ink-900/15 bg-white px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15";
  const label = "text-sm font-semibold";

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
      <label className={label}>Full name *<input name="name" required autoComplete="name" className={field} /></label>
      <label className={label}>Phone number *<input name="phone" type="tel" required autoComplete="tel" className={field} /></label>
      <label className={label}>Email<input name="email" type="email" autoComplete="email" className={field} /></label>
      <label className={label}>Preferred date<input name="date" type="date" className={field} /></label>
      <label className={label}>Branch
        <select name="branch" className={field} defaultValue="any">
          {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          <option value="any">Any branch</option>
        </select>
      </label>
      <label className={label}>Interested in
        <select name="treatment" className={field} defaultValue="Not sure yet">
          <option>Not sure yet</option>
          {treatments.map((t) => <option key={t.slug}>{t.name}</option>)}
        </select>
      </label>
      <label className={`${label} sm:col-span-2`}>Message
        <textarea name="message" rows={4} className={field} placeholder="Tell us a little about your concern (optional)" />
      </label>
      <label className="flex gap-3 text-sm text-ink-700/80 sm:col-span-2">
        <input type="checkbox" required className="mt-0.5 size-4 accent-brand-600" />
        I agree to SmileTree contacting me about my enquiry and handling my details in line with the PDPA.
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn-primary px-8 py-3.5 text-base">Send enquiry via WhatsApp</button>
        {sent && <p className="text-sm font-semibold text-brand-700" role="status">WhatsApp opened in a new tab. Press send there to reach us.</p>}
      </div>
    </form>
  );
}
