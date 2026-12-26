# SmileTree Dental Clinic website

Next.js 16 (App Router) + TypeScript + Tailwind CSS 4. Exports as a static site.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the static site to ./out (upload this folder to any host)
```

## Where to edit content

| What | File |
| --- | --- |
| Clinic name, contact details, branches, opening hours, trust-bar stats, price toggle | `src/content/site.ts` |
| Treatments (client copy + draft page content) | `src/content/treatments.ts` |
| Hero headlines, Why SmileTree, reviews, FAQ | `src/content/home.ts` |
| Dentists | `src/content/dentists.ts` |
| Quiz questions and routing | `src/content/quiz.ts` |
| Colour themes | `src/app/themes/` (pick one in `src/app/globals.css`) |
| Fonts | `src/app/layout.tsx` |
| Logo | `public/logo.png`, `public/logo-mark.png` |

## Colour themes

Two themes live in `src/app/themes/`:

- `theme-original-navy-teal.css`: the original navy and teal from the logo
- `theme-evergreen-sand.css`: deep evergreen, warm apricot and sand (currently active)

To switch, swap which `@import` line is commented out at the top of `src/app/globals.css`.
Components use theme-neutral colour names (`ink-*` for the dark colour, `brand-*` for the accent),
so a new theme is just a new file with the same variable names.

## Switches in `src/content/site.ts`

- `showPrices` (default `false`): shows "From RM X" on treatment cards and pages. Off because MDC guidelines (Section 2.8) discourage retail-style price promotion.
- `highlightPlaceholders` (default `true`): outlines placeholder text in amber and labels photo placeholders. Set to `false` before launch.

## Still needed from the clinic

Search the code for `PLACEHOLDER`.

- Branch addresses, phone and WhatsApp numbers, opening hours, exact Google Maps pins
- Main phone, WhatsApp, email, social links
- Google rating, and 4–6 reviews they have permission to show
- Dentists: names, photos (put in `public/dentists/`), roles, qualifications, quotes, and which are MDC-registered specialists
- FAQ answers (walk-ins, insurance/panels, instalments)
- Photos: hero, clinic interior, team, one per treatment (or 3D visuals)
- Review of the draft treatment page copy (overview, who it's for, journey, comparison, FAQ)
- Compliance review of absolute claims in the client's own copy, e.g. "unrivaled permanence", "permanently realign", "Erase years... in just one session", and use of "specialist" in CTAs

## Deliberately left out (client's MDC/MAB notes)

- Before-and-after slider (MAB 2/2019)
- Visible prices (toggle above)

## Later: clinic system

The enquiry form currently opens WhatsApp with a pre-filled message (`src/app/contact/EnquiryForm.tsx`).
The quiz result button does the same. When booking is built, remove `output: "export"` from
`next.config.ts` and point these at the booking API.
