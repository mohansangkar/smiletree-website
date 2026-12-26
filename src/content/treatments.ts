/**
 * Treatments.
 *
 * `headline`, `subcopy` and `cta` are the client's own copy (webcontent doc).
 * Everything under `page` (overview, who it's for, journey, comparison, FAQ)
 * is DRAFT copy written for layout purposes and must be reviewed by the clinic
 * and their compliance lead before going live.
 *
 * `priceFrom` is only shown when `site.showPrices` is true.
 */

export type Treatment = {
  slug: string;
  name: string;
  /** Short label for cards and menus */
  short: string;
  category: "Restorative" | "Orthodontics" | "Surgery" | "Cosmetic" | "Preventive" | "Jaw & TMJ";
  icon: IconName;
  featured: boolean;
  /** Photo path under /public, e.g. "/images/treatments/clear-aligners.jpg". Falls back to a placeholder when omitted. */
  image?: string;
  headline: string;
  subcopy: string;
  cta: string;
  /** One line for the treatment grid */
  blurb: string;
  /** PLACEHOLDER: starting price in RM */
  priceFrom: number | null;
  page: {
    overview: string[];
    whoFor: string[];
    journey: { title: string; text: string }[];
    comparison?: { caption: string; columns: string[]; rows: { label: string; values: string[] }[] };
    faq: { q: string; a: string }[];
  };
};

export type IconName =
  | "implant"
  | "arch"
  | "aligner"
  | "wisdom"
  | "sparkle"
  | "jaw"
  | "crown"
  | "shield"
  | "tmj"
  | "tooth";

export const treatments: Treatment[] = [
  {
    slug: "all-on-4-dental-implants",
    name: "All-on-4 Dental Implants",
    short: "All-on-4 Implants",
    image: "/images/treatment.webp",
    category: "Restorative",
    icon: "arch",
    featured: true,
    headline:
      "A Timeless Smile, Naturally Restored.",
    subcopy:
      "Full-arch renewal anchored by four carefully positioned implants for everyday ease, natural aesthetics, and lasting confidence. A complete, fixed smile supported by four precision implants, offering seamless comfort and long-term oral health without loose dentures.",
    cta: "Reserve an appointment with the specialist",
    blurb: "A fixed full-arch smile supported by four implants, as an alternative to loose dentures.",
    priceFrom: null,
    page: {
      overview: [
        "All-on-4 is a way of replacing a full arch of teeth (upper, lower, or both) with a fixed bridge that is supported by four dental implants. Because the bridge is fixed in place, it is not removed at night like a conventional denture.",
        "Planning is done with 3D CBCT imaging so the implants can be positioned to make the best use of the available bone.",
      ],
      whoFor: [
        "People missing most or all teeth in an arch",
        "Denture wearers who find their dentures loose or uncomfortable",
        "People whose remaining teeth are failing and cannot be saved",
        "Those who prefer a fixed option over a removable one",
      ],
      journey: [
        { title: "Consultation and 3D scan", text: "Your dentist reviews your medical history, takes a CBCT scan and talks through all suitable options." },
        { title: "Digital treatment plan", text: "Implant positions and your new smile are planned digitally, with an itemised fee breakdown." },
        { title: "Implant placement", text: "The four implants are placed. In suitable cases a temporary fixed bridge is fitted soon after." },
        { title: "Healing", text: "The implants integrate with the bone over a few months, with review visits along the way." },
        { title: "Final bridge", text: "Your final bridge is made and fitted, followed by a long-term maintenance routine." },
      ],
      comparison: {
        caption: "Full-arch options compared",
        columns: ["Conventional denture", "Implant-supported denture", "All-on-4 fixed bridge"],
        rows: [
          { label: "Fixed or removable", values: ["Removable", "Removable, clips on", "Fixed"] },
          { label: "Stability when eating", values: ["Can move", "Good", "Very good"] },
          { label: "Covers the palate", values: ["Usually", "Sometimes", "No"] },
          { label: "Surgery needed", values: ["No", "Yes", "Yes"] },
        ],
      },
      faq: [
        { q: "Is everyone suitable for All-on-4?", a: "Not always. Suitability depends on your bone, gum health and general health, which is assessed at consultation with a 3D scan." },
        { q: "How long does the whole process take?", a: "It varies from person to person. Your dentist will give you a timeline in your treatment plan." },
      ],
    },
  },
  {
    slug: "clear-aligners",
    name: "Clear Aligners",
    short: "Clear Aligners",
    image: "/images/treatment.webp",
    category: "Orthodontics",
    icon: "aligner",
    featured: true,
    headline: "A Straighter Smile, Designed for Subtlety",
    subcopy:
      "Virtually invisible, remarkably comfortable, and custom-crafted using 3D digital scanning. Meet with our team to visualize your transformation before you begin.",
    cta: "Reserve a Consultation",
    blurb: "Discreet, removable trays planned with 3D digital scanning to straighten teeth.",
    priceFrom: null,
    page: {
      overview: [
        "Clear aligners are a series of thin, transparent trays that gradually move your teeth. Each set is worn for a set period before moving to the next.",
        "We use an intraoral scanner instead of messy moulds, so you can see a digital preview of the planned movement before you decide.",
      ],
      whoFor: [
        "Adults and teens with crowding or spacing",
        "Mild to moderate bite problems",
        "People who relapsed after earlier braces",
        "Anyone who prefers a discreet, removable option",
      ],
      journey: [
        { title: "Consultation and scan", text: "A 3D intraoral scan and examination to check if aligners suit you." },
        { title: "Digital preview", text: "See a simulation of how your teeth are planned to move." },
        { title: "Aligners fitted", text: "Your first trays are fitted and you learn how to wear and clean them." },
        { title: "Progress reviews", text: "Regular check-ins to keep treatment on track." },
        { title: "Retainers", text: "Retainers help hold your teeth in their new position." },
      ],
      comparison: {
        caption: "Clear aligners and fixed braces compared",
        columns: ["Clear aligners", "Fixed braces"],
        rows: [
          { label: "Appearance", values: ["Nearly invisible", "Visible brackets"] },
          { label: "Removable", values: ["Yes, for eating and brushing", "No"] },
          { label: "Wear time", values: ["About 20–22 hours a day", "Always on"] },
          { label: "Suits complex cases", values: ["Many, not all", "Yes"] },
        ],
      },
      faq: [
        { q: "How many hours a day do I wear them?", a: "Usually 20 to 22 hours a day. They come out only for eating, drinking anything other than water, and cleaning." },
        { q: "Will I need retainers afterwards?", a: "Yes. Retainers are an important part of keeping your result." },
      ],
    },
  },
  {
    slug: "impacted-teeth",
    name: "Impacted & Wisdom Teeth Removal",
    short: "Impacted Teeth",
    image: "/images/treatment.webp",
    category: "Surgery",
    icon: "wisdom",
    featured: true,
    headline: "Safe, Gentle Relief for Impacted Wisdom Teeth.",
    subcopy:
      "Trapped or angled wisdom teeth or other impacted teeth can cause pain, swelling, and crowding. Our experienced Oral and Maxillofacial Surgeons use advanced 2D and 3D digital imaging to remove impacted teeth safely with minimal discomfort. Before the procedure, your surgeon will walk you through the risks and benefits, so you feel fully informed and confident.",
    cta: "Book a Wisdom Tooth Assessment",
    blurb: "Assessment and removal of trapped or angled wisdom teeth, planned with 2D and 3D imaging.",
    priceFrom: null,
    page: {
      overview: [
        "A tooth is impacted when it cannot come through the gum fully, often because there is not enough space. Wisdom teeth are the most common example.",
        "We use 2D and 3D imaging to see the tooth's position and its relationship to nearby nerves before planning removal.",
      ],
      whoFor: [
        "Pain, pressure or swelling around the back teeth",
        "Repeated gum infections around a partly erupted tooth",
        "Food trapping or decay next to a wisdom tooth",
        "Impacted teeth found on an X-ray during orthodontic planning",
      ],
      journey: [
        { title: "Assessment", text: "Examination and X-ray or CBCT scan to see the tooth's position." },
        { title: "Explanation of options", text: "Your surgeon explains the risks, benefits and alternatives, including leaving the tooth." },
        { title: "Procedure", text: "Removal under local anaesthetic, with sedation or general anaesthesia options where appropriate." },
        { title: "Aftercare", text: "Clear aftercare instructions and a review visit to check healing." },
      ],
      faq: [
        { q: "Do all wisdom teeth need to be removed?", a: "No. Wisdom teeth that are healthy and causing no problems may be monitored instead." },
        { q: "How long is recovery?", a: "Most people feel better within a few days to a week. Your surgeon will advise based on your case." },
      ],
    },
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    short: "Dental Implants",
    image: "/images/treatment.webp",
    category: "Restorative",
    icon: "implant",
    featured: true,
    headline: "The Pinnacle of Implantology. Built for a Lifetime.",
    subcopy:
      "Forget standard dental work. Using Swiss-engineered titanium and hand-layered porcelain, our specialists rebuild your smile with microscopic precision. No shortcuts, no compromises—just unrivaled permanence.",
    cta: "Reserve Your Diagnostic Session",
    blurb: "Replace one or more missing teeth with titanium implants planned in 3D.",
    priceFrom: null,
    page: {
      overview: [
        "A dental implant is a small titanium post placed in the jawbone to act as a tooth root. Once healed, it supports a crown, bridge or denture.",
        "Implant surgery is planned with 3D CBCT imaging so the implant can be placed in the most suitable position.",
      ],
      whoFor: [
        "One or more missing teeth",
        "People who prefer not to have neighbouring teeth prepared for a bridge",
        "Adults with healthy gums and enough bone (or who are suitable for bone grafting)",
      ],
      journey: [
        { title: "Diagnostic session", text: "Examination, 3D scan and discussion of all replacement options." },
        { title: "3D implant planning", text: "Implant position is planned digitally before surgery." },
        { title: "Implant placement", text: "The implant is placed under local anaesthetic." },
        { title: "Healing", text: "The implant bonds with the bone over a few months." },
        { title: "Crown fitted", text: "A custom crown is made and fitted on the implant." },
      ],
      comparison: {
        caption: "Ways to replace a missing tooth",
        columns: ["Dental implant", "Bridge", "Removable denture"],
        rows: [
          { label: "Fixed or removable", values: ["Fixed", "Fixed", "Removable"] },
          { label: "Affects neighbouring teeth", values: ["No", "Yes, they are prepared", "Clasps may rest on them"] },
          { label: "Surgery needed", values: ["Yes", "No", "No"] },
          { label: "Treatment time", values: ["Several months", "A few weeks", "A few weeks"] },
        ],
      },
      faq: [
        { q: "Does implant surgery hurt?", a: "It is done under local anaesthetic. Most people report mild discomfort afterwards that is managed with simple painkillers." },
        { q: "How long do implants last?", a: "With good oral hygiene and regular check-ups, implants can last many years. Your dentist will explain what affects this." },
      ],
    },
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    short: "Teeth Whitening",
    image: "/images/treatment.webp",
    category: "Cosmetic",
    icon: "sparkle",
    featured: true,
    headline: "Your Brightest Smile, Unlocked.",
    subcopy:
      "Erase years of coffee, tea, and everyday stains in just one session. Our enamel-safe treatment delivers noticeably whiter teeth",
    cta: "Book now",
    blurb: "Professional, dentist-supervised whitening for stains from coffee, tea and ageing.",
    priceFrom: null,
    page: {
      overview: [
        "Professional whitening uses a dentist-supervised whitening gel to lighten the colour of natural teeth.",
        "Before whitening, your dentist checks for decay or gum problems and explains what result is realistic for your teeth.",
      ],
      whoFor: [
        "Stains from coffee, tea or smoking",
        "Teeth that have yellowed with age",
        "Anyone preparing for a special occasion",
      ],
      journey: [
        { title: "Check-up and shade check", text: "We make sure your teeth and gums are healthy and record your starting shade." },
        { title: "Whitening session", text: "Your gums are protected and the whitening gel is applied in clinic." },
        { title: "Aftercare", text: "Tips for keeping your result, and optional take-home top-up trays." },
      ],
      comparison: {
        caption: "Whitening options compared",
        columns: ["In-clinic whitening", "Take-home trays", "Over-the-counter"],
        rows: [
          { label: "Supervised by a dentist", values: ["Yes", "Yes", "No"] },
          { label: "Speed", values: ["One visit", "1–2 weeks", "Varies"] },
          { label: "Custom fit", values: ["Yes", "Yes", "No"] },
        ],
      },
      faq: [
        { q: "Will whitening change the colour of my crowns or fillings?", a: "No. Whitening works on natural teeth only, so existing crowns or fillings may need to be matched afterwards." },
        { q: "Is sensitivity normal?", a: "Some people feel temporary sensitivity. Your dentist will advise on how to manage it." },
      ],
    },
  },
  {
    slug: "orthodontic-surgery-dentofacial-deformity",
    name: "Orthodontics & Surgery for Dentofacial Deformity",
    short: "Jaw Correction",
    image: "/images/treatment.webp",
    category: "Surgery",
    icon: "jaw",
    featured: true,
    headline: "Reclaim the Balance, Function, and Confidence You Were Meant to Have.",
    subcopy:
      "Living with a jaw discrepancy means constantly compensating—from how you chew to how you smile. You don't have to settle for daily discomfort anymore. By combining precision orthodontics with corrective jaw surgery, we permanently realign your bite at the root, giving you the effortless comfort and confidence you deserve.",
    cta: "Get a private consult with our specialist",
    blurb: "Orthodontics combined with corrective jaw surgery for significant bite and jaw imbalance.",
    priceFrom: null,
    page: {
      overview: [
        "When the upper and lower jaws do not line up, braces alone may not be enough. Orthognathic (corrective jaw) surgery, combined with orthodontics, repositions the jaws to improve bite and facial balance.",
        "This is a team approach: your orthodontist and oral and maxillofacial surgeon plan your treatment together using 3D imaging.",
      ],
      whoFor: [
        "Significant underbite, overbite or open bite",
        "Facial or jaw asymmetry",
        "Difficulty chewing, biting or speaking because of jaw position",
        "Adults whose jaw growth has finished",
      ],
      journey: [
        { title: "Joint consultation", text: "Assessment by the orthodontist and surgeon, with 3D imaging and records." },
        { title: "Pre-surgical orthodontics", text: "Braces or aligners align the teeth in preparation for surgery." },
        { title: "Corrective jaw surgery", text: "Surgery in hospital to reposition the jaws." },
        { title: "Post-surgical orthodontics", text: "Final fine-tuning of the bite." },
        { title: "Retention", text: "Retainers and reviews to maintain the result." },
      ],
      faq: [
        { q: "How long does treatment take?", a: "Combined treatment often takes between one and a few years in total. Your team will give you a personalised timeline." },
        { q: "Is the surgery done in hospital?", a: "Yes, corrective jaw surgery is carried out in a hospital setting under general anaesthesia." },
      ],
    },
  },
  {
    slug: "prosthodontics-veneers-crowns-bridges",
    name: "Prosthodontics (Veneers, Crowns & Bridges)",
    short: "Veneers, Crowns & Bridges",
    image: "/images/treatment.webp",
    category: "Cosmetic",
    icon: "crown",
    featured: true,
    headline: "Love Your Smile Again—Naturally",
    subcopy:
      "Whether you are repairing a damaged tooth or filling a gap, our custom front-tooth crowns and bridges are designed to look, feel, and shine just like your own. Discover a seamless restoration that brings your smile back to life.",
    cta: "Book a Smile Consultation",
    blurb: "Custom veneers, crowns and bridges to repair chipped, worn or missing teeth.",
    priceFrom: null,
    page: {
      overview: [
        "Prosthodontics covers restoring and replacing teeth. Veneers are thin shells bonded to the front of teeth, crowns cover a whole tooth, and bridges replace a missing tooth by attaching to the teeth on either side.",
        "Restorations are designed using digital scans and shade-matched to your natural teeth.",
      ],
      whoFor: [
        "Chipped, cracked or worn teeth",
        "Gaps or uneven tooth shapes",
        "Old crowns or bridges that need replacing",
        "A tooth weakened by a large filling or root canal treatment",
      ],
      journey: [
        { title: "Smile consultation", text: "Examination, photos and a discussion of what you'd like to change." },
        { title: "Planning and preview", text: "A digital or mock-up preview of the planned result where suitable." },
        { title: "Preparation", text: "Teeth are prepared and scanned; a temporary may be fitted." },
        { title: "Fitting", text: "Your custom restoration is checked, adjusted and fitted." },
      ],
      comparison: {
        caption: "Veneers, crowns and bridges compared",
        columns: ["Veneer", "Crown", "Bridge"],
        rows: [
          { label: "Best for", values: ["Shape and colour of front teeth", "Damaged or weak teeth", "Replacing a missing tooth"] },
          { label: "Tooth coverage", values: ["Front surface", "Whole tooth", "Teeth either side of the gap"] },
          { label: "Tooth preparation", values: ["Minimal", "Moderate", "Moderate, on neighbouring teeth"] },
        ],
      },
      faq: [
        { q: "Will my crown look natural?", a: "Crowns and veneers are shade-matched to your own teeth. Your dentist will show you the planned result before fitting." },
        { q: "How many visits does it take?", a: "Usually two or more visits, depending on the type of restoration." },
      ],
    },
  },
  {
    slug: "post-trauma-dental-rehabilitation",
    name: "Post Dentofacial Trauma & Dental Rehabilitation",
    short: "Trauma Rehabilitation",
    image: "/images/treatment.webp",
    category: "Surgery",
    icon: "shield",
    featured: true,
    headline: "Restoring Function and Aesthetics After Dentofacial Trauma",
    subcopy:
      "When an accident compromises your smile, you deserve more than a standard repair—you deserve architectural restoration. Led by specialists in complex maxillofacial reconstruction, our clinic pairs surgical-grade 3D imaging with custom-milled Swiss titanium and master ceramists to rebuild your natural anatomy with microscopic precision. Every phase of your care is discreet, comfortable, and tailored exclusively to you.",
    cta: "Request Your Private Consultation",
    blurb: "Rebuilding teeth and jaw function after accidents, falls or sports injuries.",
    priceFrom: null,
    page: {
      overview: [
        "Injuries to the face and mouth can damage teeth, gums and jaw bones. Rehabilitation brings together surgery, implants and restorations to rebuild both function and appearance.",
        "Each case is planned with 3D imaging and coordinated across the clinical team.",
      ],
      whoFor: [
        "Broken, loosened or knocked-out teeth after an accident",
        "Jaw fractures that have healed with a poor bite",
        "Missing teeth or bone following trauma",
      ],
      journey: [
        { title: "Urgent care", text: "If you've just had an injury, contact us or the nearest emergency department straight away." },
        { title: "Full assessment", text: "Clinical examination and 3D imaging of teeth and jaws." },
        { title: "Staged rehabilitation plan", text: "A step-by-step plan covering surgery, implants and restorations as needed." },
        { title: "Treatment and review", text: "Each phase is carried out with regular reviews." },
      ],
      faq: [
        { q: "A tooth has just been knocked out. What do I do?", a: "Hold it by the crown (not the root), rinse gently, keep it in milk or saliva, and contact us or go to an emergency department immediately." },
      ],
    },
  },
  {
    slug: "tmj-management",
    name: "Comprehensive TMJ Management",
    short: "TMJ & Jaw Pain",
    image: "/images/treatment.webp",
    category: "Jaw & TMJ",
    icon: "tmj",
    featured: true,
    headline: "Expert Care for TMJ Disorder and Chronic Jaw Pain.",
    subcopy:
      "You don’t have to guess what’s causing your jaw clicking, facial soreness, or migraines anymore. With proven diagnostic precision and gentle, non-invasive therapies, we restore natural movement to your jaw and peace of mind to your daily life.",
    cta: "Call us for an appointment",
    blurb: "Diagnosis and gentle, non-invasive care for jaw clicking, soreness and tension headaches.",
    priceFrom: null,
    page: {
      overview: [
        "The temporomandibular joint (TMJ) connects your lower jaw to your skull. TMJ disorders can cause clicking, pain, limited opening and headaches.",
        "Care usually starts with conservative, non-invasive treatment such as splints, exercises and habit advice.",
      ],
      whoFor: [
        "Jaw clicking, popping or locking",
        "Pain in the jaw, face or around the ear",
        "Tension headaches or teeth grinding",
        "Difficulty opening the mouth fully",
      ],
      journey: [
        { title: "Detailed assessment", text: "History, jaw examination and imaging where needed." },
        { title: "Diagnosis", text: "Your dentist explains what is likely causing your symptoms." },
        { title: "Conservative care", text: "Splints, exercises, and advice on habits and stress." },
        { title: "Review", text: "Progress reviews and referral for further care if needed." },
      ],
      faq: [
        { q: "Will I need surgery?", a: "Most TMJ problems are managed without surgery. Your dentist will discuss all options with you." },
      ],
    },
  },
  {
    slug: "general-dentistry",
    name: "General Dentistry",
    short: "General Dentistry",
    image: "/images/treatment.webp",
    category: "Preventive",
    icon: "tooth",
    featured: false,
    headline: "Everyday Preventive Care for a Healthy, Lasting Smile.",
    subcopy:
      "From gentle ultrasonic scaling and polishing to tooth-colored fillings and routine check-ups, our experienced dentists keep your teeth and gums healthy in a calm, unhurried setting—helping you prevent issues before they start.",
    cta: "Book a General Check-Up",
    blurb: "Check-ups, scaling and polishing, tooth-coloured fillings, root canal treatment and extractions.",
    priceFrom: null,
    page: {
      overview: [
        "Regular check-ups help find problems early, when they are simpler to treat. General dentistry covers the everyday care that keeps your teeth and gums healthy.",
        "Services include check-ups, scaling and polishing, tooth-coloured fillings, root canal treatment, simple extractions and children's dentistry.",
      ],
      whoFor: [
        "Everyone, from children to seniors",
        "Routine six-monthly check-ups and scaling",
        "Toothache, sensitivity or a broken filling",
        "Families looking for one clinic for everyone",
      ],
      journey: [
        { title: "Check-up", text: "A thorough examination of teeth, gums and soft tissues, with low-radiation digital X-rays if needed." },
        { title: "Scaling and polishing", text: "Gentle ultrasonic cleaning to remove plaque and tartar." },
        { title: "Treatment if needed", text: "Fillings or other care, explained with an itemised fee before we start." },
        { title: "Prevention plan", text: "Home-care advice and your next recall date." },
      ],
      faq: [
        { q: "How often should I have a check-up?", a: "Most people benefit from a check-up and scaling every six months, but your dentist may suggest a different interval." },
        { q: "Do you treat children?", a: "Yes. We see children of all ages and aim to make every visit a positive one." },
      ],
    },
  },
];

export const featuredTreatments = treatments.filter((t) => t.featured);

export function getTreatment(slug: string) {
  return treatments.find((t) => t.slug === slug);
}
