/**
 * PLACEHOLDER dentists. Replace with the real team.
 * Only practitioners registered as dental specialists with the Malaysian
 * Dental Council may be labelled "Specialist" (set `specialist: true`).
 */
export type Dentist = {
  id: string;
  name: string;
  role: string;
  focus: string;
  qualifications: string;
  branches: string[];
  quote?: string;
  bio: string;
  specialist: boolean;
  /** Path under /public, e.g. "/dentists/dr-name.jpg" */
  photo?: string;
  featured: boolean;
};

export const dentists: Dentist[] = [
  {
    id: "drchai",
    name: "Dr. Chai Bin Xuan",
    role: "General & Minor Oral Surgeon",
    focus: "General dentristry, dental implants, jaw surgery",
    qualifications: "Bachelor of Dental Surgeon (BDS, MAHE)",
    branches: ["kluang", "gleneagles-johor"],
    quote: "A short personal quote about how they care for patients.",
    bio: "A short paragraph about the dentist's background, experience and approach to care.",
    specialist: false,
    featured: false,
    photo: "/images/doctors/DrChai.jpg"
  },
  {
    id: "drjash",
    name: "Dr. Jashveena A/P Raja Sekaran",
    role: "Restorative Dentistry, Prosthodontics & Minor Oral Surgery",
    focus: "Dental fillings, denture fabrication and rehabilitation, dental extractions and minor oral surgical procedures",
    qualifications: "Bachelor Of Dental Surgery, Manipal Academy Of Higher Education (MAHE)",
    branches: ["gleneagles-johor"],
    quote: "Every patient deserves to feel heard, comfortable and confident in their care. I take the time to understand your concerns and explain your options clearly, so we can plan your treatment together.",
    bio: "Dr. Jashveena has a special interest in restorative dentistry, prosthodontics and minor oral surgery, with a focus on comprehensive dental care. Her work includes dental fillings, dentures, extractions and minor oral surgery. She is known for her gentle, empathetic manner and takes particular care with patients who feel anxious about dental visits. She explains each patient's condition and treatment options clearly, so they can make confident decisions about their care. Dr. Jashveena is committed to lifelong learning and has completed continuing professional development courses across many areas of dentistry.",
    specialist: true,
    featured: true,
    photo: "/images/doctors/DrJash.jpg"
  },
  {
    id: "drsurren",
    name: "Dr. Surren Rajoo",
    role: "Prosthodontist",
    focus: "Minor oral surgery, wisdom tooth removal, oral lesion biopsy",
    qualifications: "Bachelor Of Dental Surgery (BDS, MAHE)",
    branches: ["kluang"],
    quote: "Surgery doesn't have to be something to fear. I focus on gentle, careful techniques and good pain control, and I take the time to listen so your treatment fits you, not just your symptoms.",
    bio: "Dr. Surren has a special interest in minor oral surgery, particularly the surgical removal of impacted wisdom teeth and the diagnosis and management of minor oral lesions through biopsy. Drawing on four years of experience in oral and maxillofacial surgery, Dr. Surren aims to make every procedure as comfortable as possible, with an emphasis on effective pain control and smooth, gentle techniques. The approach is patient-centred: listening carefully and considering each patient's overall well-being rather than treating symptoms in isolation. Compassionate care, clear communication and treatment tailored to each patient's needs are at the heart of every visit.",
    specialist: true,
    featured: true,
    photo: "/images/doctors/DrRaj.jpg"
  },
  {
    id: "drtea",
    name: "Dr. Tea Jing Tong",
    role: "General Dental Practitioner",
    focus: "Restorative and endodontics, preventive and periodontal management",
    qualifications: "Bachelor of Dental Surgery (BDS, IMU)",
    branches: ["kluang"],
    quote: "I believe a visit to the dentist should feel comfortable and unhurried. My aim is to care for your teeth gently today while helping you keep them healthy for the long term.",
    bio: "Dr. Tea has a special interest in restorative dentistry and endodontics (root canal treatment), as well as preventive care and the management of gum health. Committed to gentle, patient-centred care, Dr. Tea places strong emphasis on long-term oral health and on making every visit a comfortable experience.",
    specialist: false,
    featured: false,
    photo: "/images/doctors/DrTea.jpg"
  },
  {
    id: "drting",
    name: "Dr. Ting Chee Hong",
    role: "General Dental Practitioner",
    focus: "Aesthetic filling, root canal treatment",
    qualifications: "Bachelor of Dentistry (BDS)",
    branches: ["gleneagles-johor"],
    quote: "Good dentistry starts with listening. I take the time to explain each step clearly, so you feel informed, at ease and confident in your treatment.",
    bio: "Dr. Ting has a special interest in aesthetic tooth-coloured fillings and root canal treatment, helping patients restore and save their natural teeth. Known for clear communication and a compassionate, patient-centred approach, Dr. Ting takes the time to understand each patient's concerns and explain treatment options so they feel comfortable and confident in their care.",
    specialist: false,
    featured: false,
    photo: "/images/doctors/DrTing.jpg"
  },
  {
    id: "drlee",
    name: "Dr. Lee Wan Jen",
    role: "General Dental Practitioner",
    focus: "Aesthetic filling, root canal treatment",
    qualifications: "Bachelor of Dentistry (BDS)",
    branches: ["gleneagles-johor"],
    quote: "I believe every patient deserves care they can trust. That's why my treatment is guided by the latest scientific evidence, so you can be confident you're receiving the best options available.",
    bio: "Dr. Lee has a special interest in the surgical removal of wisdom teeth, dental implants and periodontal (gum) treatment. Dr. Lee is committed to evidence-based dentistry, with every treatment plan guided by the latest scientific research, so patients can feel confident they are receiving care that is safe, effective and up to date.",
    specialist: false,
    featured: false,
    photo: "/images/doctors/DrLee.jpg"
  },
  {
    id: "drzubaidah",
    name: "Dr. Zubaidah binti Mohammad Zubir",
    role: "Orthodontist",
    focus: "Orthodontics, braces and aligners, general dentistry",
    qualifications: "BDS (University of Malaya), DClinDent Orthodontics (UiTM), MOrth RCS (England)",
    branches: ["gleneagles-johor"],
    quote: "A confident smile can change how you feel every day. I take the time to plan each treatment carefully, so you can enjoy a healthy, well-aligned smile that lasts.",
    bio: "Dr. Zubaidah is a registered orthodontic specialist with 13 years of experience in orthodontics. Dr. Zubaidah holds a Bachelor of Dental Surgery from the University of Malaya and a Doctor of Clinical Dentistry in Orthodontics from Universiti Teknologi MARA, and is a Member in Orthodontics of the Royal College of Surgeons of England. Alongside orthodontics, Dr. Zubaidah also provides general dental care.",
    specialist: true,
    featured: true,
    photo: "/images/doctors/DrZubaidah.jpg"
  },
];
