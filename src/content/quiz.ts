/** "Find your treatment" quiz, from the client's copy. */

export type Option = { id: string; label: string; next?: string; result?: string };

export const q1 = {
  question: "What is your primary goal or concern right now?",
  options: [
    { id: "A", label: "Brighter teeth or improving the shape/look of chipped or worn teeth", next: "A" },
    { id: "B", label: "Replacing missing teeth or stabilizing loose dentures", next: "B" },
    { id: "C", label: "Straightening crooked teeth or correcting a jaw/bite imbalance", next: "C" },
    { id: "D", label: "Jaw clicking, facial soreness, or tension headaches", next: "D" },
    { id: "E", label: "Pain/swelling near back teeth, recovery from an injury/accident, or a routine check-up", next: "E" },
  ] satisfies Option[],
};

export const q2: Record<string, { question: string; options: Option[] }> = {
  A: {
    question: "Which matters most to you right now?",
    options: [
      { id: "A1", label: "Lifting stains from coffee, tea, or aging for a brighter shade", result: "teeth-whitening" },
      { id: "A2", label: "Fixing chips, gaps, worn edges, or replacing older crowns/bridges", result: "prosthodontics-veneers-crowns-bridges" },
    ],
  },
  B: {
    question: "How many teeth need replacing?",
    options: [
      { id: "B1", label: "Most or all teeth in an arch (or replacing loose dentures)", result: "all-on-4-dental-implants" },
      { id: "B2", label: "One or a few missing teeth", result: "dental-implants" },
    ],
  },
  C: {
    question: "Which best matches your situation?",
    options: [
      { id: "C1", label: "Crooked teeth, spacing, or mild bite alignment using discreet trays", result: "clear-aligners" },
      { id: "C2", label: "Significant jaw mismatch, bite imbalance, or functional jaw asymmetry", result: "orthodontic-surgery-dentofacial-deformity" },
    ],
  },
  D: {
    question: "How long have you noticed jaw clicking, stiffness, or facial/migraine discomfort?",
    options: [
      { id: "D1", label: "Ongoing or recurring symptoms affecting chewing or daily comfort", result: "tmj-management" },
      { id: "D2", label: "Started suddenly after a knock, fall, or dental accident", result: "post-trauma-dental-rehabilitation" },
    ],
  },
  E: {
    question: "What fits best today?",
    options: [
      { id: "E1", label: "Pain, pressure, or gum swelling from trapped/angled wisdom or impacted teeth", result: "impacted-teeth" },
      { id: "E2", label: "Damage or tooth/jaw injury after an accident or trauma", result: "post-trauma-dental-rehabilitation" },
      { id: "E3", label: "Routine scaling, check-up, or general dental care", result: "general-dentistry" },
    ],
  },
};

export const q3 = {
  question: "How soon would you like to be seen?",
  options: [
    { id: "A", label: "Immediately / within a few days", badge: "Urgent" },
    { id: "B", label: "Within the next 2 to 4 weeks", badge: "Within 2–4 weeks" },
    { id: "C", label: "Just exploring options and specialist availability", badge: "Exploring options" },
  ],
};

export const q4 = {
  question: "Which factor is most important to you in your care?",
  options: [
    { id: "A", label: "Specialist-led surgical or complex reconstruction precision", badge: "Specialist-led care" },
    { id: "B", label: "Subtle, comfortable, or non-invasive options that fit daily life", badge: "Comfort first" },
    { id: "C", label: "Clear step-by-step planning, imaging, and upfront guidance", badge: "Clear planning" },
  ],
};

export const q5 = {
  question: "Which SmileTree branch do you prefer?",
  options: [
    { id: "kluang", label: "SmileTree Dental Clinic Kluang", badge: "Kluang" },
    { id: "gleneagles-johor", label: "Dental Clinic @Gleneagles Johor", badge: "@Gleneagles Johor" },
    { id: "any", label: "Any branch with the right specialist available", badge: "Any branch" },
  ],
};

export const quizDisclaimer =
  "Quiz results are for educational guidance only. Final treatment suitability requires an in-person clinical examination and diagnostic imaging.";
