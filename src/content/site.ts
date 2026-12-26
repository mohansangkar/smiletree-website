/**
 * Site-wide settings and clinic details.
 *
 * Anything marked PLACEHOLDER still needs real information from the clinic.
 * Search the project for "PLACEHOLDER" to find every spot.
 */

export const site = {
  name: "SmileTree Dental Clinic",
  shortName: "SmileTree",
  tagline: "Smile with Confidence",
  description:
    "Gentle, patient-first dental care across every SmileTree Dental Clinic branch in Johor, combining modern clinical standards with an unhurried approach.",

  /**
   * Prices are hidden by default because MDC guidelines (Section 2.8)
   * discourage retail-style price promotion of regulated procedures.
   * Set to true to show "From RM X" on treatment cards and pages.
   */
  showPrices: false,

  /**
   * Shows a dashed outline and label on placeholder content so it is easy
   * to spot while reviewing. Set to false before going live.
   */
  highlightPlaceholders: true,

  /** PLACEHOLDER: main contact details */
  contact: {
    phone: "+60 16-202 4045",
    whatsapp: "60162024045",
    email: "hello@smiletree.example",
  },

  /** Trust bar. PLACEHOLDER: Google rating */
  stats: [
    { value: "10", suffix: "years", label: "Caring for Johor smiles" },
    { value: "20k+", suffix: "", label: "Patients seen and treated" },
    { value: "4.6", suffix: "★", label: "Google rating", placeholder: false },
  ],

  social: {
    facebook: "#", // PLACEHOLDER
    instagram: "#", // PLACEHOLDER
  },
};

export type Branch = {
  id: string;
  name: string;
  area: string;
  address: string;
  phone: string;
  whatsapp: string;
  hours: { days: string; time: string }[];
  /** Search text used for the embedded Google Map */
  mapQuery: string;
  mapLink: string;
  placeholder: boolean;
};

/** PLACEHOLDER: addresses, phones, hours and map pins for both branches */
export const branches: Branch[] = [
  {
    id: "kluang",
    name: "Klinik Pergigian Smile Tree",
    area: "Kluang, Johor",
    address: "5, Jalan Ciku, Kampung Masjid Lama, 86000 Kluang, Johor.",
    phone: "+6 07-778 5698",
    whatsapp: "60162024045",
    hours: [
      { days: "Sun – Fri", time: "9:00 am – 9:00 pm" },
      { days: "Sat & public holidays", time: "Closed" },
    ],
    mapQuery: "Klinik Pergigian Smile Tree, Kluang, Johor",
    mapLink: "https://maps.app.goo.gl/heMpb8rsbBUeQovg7",
    placeholder: false,
  },
  {
    id: "gleneagles-johor",
    name: "Dental Clinic @Gleneagles Johor",
    area: "Gleneagles Hospital Medini, Johor",
    address: "Level 01, No. 2, Jalan Medini Utara 4, 79250 Iskandar Puteri, Johor.",
    phone: "+6012-750 0323",
    whatsapp: "60127500323",
    hours: [
      { days: "Mon – Fri", time: "9:00 am – 6:00 pm" },
      { days: "Sat", time: "9:00 am – 1:00 pm" },
      { days: "Sun & public holidays", time: "Closed" },
    ],
    mapQuery: "Dental Clinic @Gleneagles Medini",
    mapLink: "https://maps.app.goo.gl/t7XCE6U4KqmrCptP8",
    placeholder: false,
  },
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/treatments/", label: "Treatments" },
  { href: "/dentists/", label: "Dentists" },
  { href: "/contact/", label: "Contact" },
];

export function whatsappLink(number: string, text?: string) {
  const base = `https://wa.me/${number}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function mapEmbedUrl(query: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}
