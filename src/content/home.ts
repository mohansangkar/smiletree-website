/** Home page copy. Hero lines and "Why SmileTree" are the client's copy. */

export const heroLines: { text: string; topic: string; href: string }[] = [
  { text: "Combining preventive care and modern technology to deliver lifelong health and wellness.", topic: "General care", href: "/treatments/general-dentistry/" },
  { text: "Kids love us. Parents trust us!", topic: "Children's dentistry", href: "/treatments/general-dentistry/" },
  { text: "Dentistry is our profession, but people are our focus.", topic: "Our team", href: "/dentists/" },
  { text: "Experience the gentle difference.", topic: "Scaling", href: "/treatments/general-dentistry/" },
  { text: "Creating the healthy smile you want through science and artistry.", topic: "General dentistry", href: "/treatments/general-dentistry/" },
  { text: "Getting to the root of your dental issue.", topic: "Root canal treatment", href: "/treatments/general-dentistry/" },
  { text: "Removing the pain, painlessly.", topic: "Extractions & wisdom teeth", href: "/treatments/impacted-teeth/" },
  { text: "Advanced dentistry.", topic: "Dental implants & 3D planning", href: "/treatments/dental-implants/" },
  { text: "Rebuilding smiles. Restoring function.", topic: "Post-trauma rehabilitation", href: "/treatments/post-trauma-dental-rehabilitation/" },
];

export const why = {
  headline: "Thoughtful Dentistry, Built Around You.",
  subcopy:
    "Choosing a dental clinic is personal. Whether you are visiting for a routine check-up or a complex restoration, we focus on clear communication, gentle techniques, and honest clinical guidance—so you always feel comfortable in the chair.",
  reasons: [
    {
      icon: "ear",
      title: "We Listen First, Recommend Second",
      text: "Every smile and medical history is different. Instead of rushing into procedures, your dentist takes the time to hear your concerns, review your digital scans together with you, and explain all suitable options—including the risks, benefits, and expected recovery—before you make any decision.",
    },
    {
      icon: "layers",
      title: "Comprehensive Care Under One Roof",
      text: "From routine six-month scaling and preventive check-ups to specialized procedures like clear aligners, impacted wisdom tooth surgery, TMJ management, and full-arch dental implants, our multidisciplinary team collaborates across disciplines so your care stays seamless and well-coordinated.",
    },
    {
      icon: "scan",
      title: "Modern Diagnostics for Precision and Comfort",
      text: "We invest in 2D and 3D digital imaging and intraoral scanners to plan treatments accurately and reduce guesswork. Modern diagnostic tools help our clinicians assess your oral health thoroughly while keeping your visits smoother and more comfortable.",
    },
    {
      icon: "receipt",
      title: "Clear, Upfront Treatment Plans",
      text: "Dental costs shouldn't come as a surprise. After your clinical examination, we provide a transparent, itemized breakdown of your proposed treatment plan and discuss available payment or corporate panel options privately before any procedure begins.",
    },
    {
      icon: "sterile",
      title: "Standardized Hygiene Across Every Branch",
      text: "As a unified dental network, every SmileTree branch follows strict infection-control protocols, hospital-grade sterilization standards, and consistent clinical record-keeping—giving you the same dependable standard of care regardless of which location you visit.",
    },
  ] as const,
};

/** PLACEHOLDER: replace with real reviews the clinic has permission to show. */
export const reviews = [
  { name: "Patient name", source: "Google review", rating: 5, text: "Review text goes here. Ask the clinic for 4 to 6 genuine reviews they have permission to display." },
  { name: "Patient name", source: "WhatsApp message", rating: 5, text: "Review text goes here. WhatsApp screenshots can be retyped here with the patient's consent." },
  { name: "Patient name", source: "Google review", rating: 5, text: "Review text goes here. Keep reviews factual and avoid claims about guaranteed results." },
];

/** PLACEHOLDER: questions are suggestions; answers need clinic confirmation. */
export const faqs = [
  { q: "Do I need an appointment, or can I walk in?", a: "Answer to be confirmed by the clinic." },
  { q: "What happens at my first consultation?", a: "Your dentist listens to your concerns, examines your teeth and gums, takes digital X-rays or scans if needed, and explains all suitable options with an itemised fee breakdown before any treatment begins." },
  { q: "Do you accept insurance or corporate panels?", a: "Answer to be confirmed by the clinic (list of accepted panels and insurers)." },
  { q: "Do you offer instalment or payment plans?", a: "Answer to be confirmed by the clinic." },
  { q: "Do you treat children?", a: "Yes. We see children of all ages and aim to make every visit calm and positive." },
  { q: "What should I do in a dental emergency?", a: "Call or WhatsApp your nearest branch straight away. Outside opening hours, go to the nearest hospital emergency department." },
];
