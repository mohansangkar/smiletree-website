import type { IconName } from "@/content/treatments";

type Name =
  | IconName
  | "check"
  | "arrow"
  | "phone"
  | "whatsapp"
  | "pin"
  | "clock"
  | "mail"
  | "star"
  | "ear"
  | "layers"
  | "scan"
  | "receipt"
  | "sterile"
  | "menu"
  | "close"
  | "chevron"
  | "quote"
  | "user";

const paths: Record<Name, React.ReactNode> = {
  tooth: <path d="M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 7.5.4 2.6.8 6 2.5 6s1.8-3.5 2.5-5.5c.3-.9.6-1.5 2-1.5s1.7.6 2 1.5c.7 2 .8 5.5 2.5 5.5s2.1-3.4 2.5-6c.5-3 2-4.5 2-7.5C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3Z" />,
  implant: <><path d="M8 3h8c0 3-1 5-4 5S8 6 8 3Z" /><path d="M9.5 9.5h5M9 12.5h6M9.5 15.5h5M10.5 18.5h3M12 8v13" /></>,
  arch: <><path d="M3 15c0-5.5 4-10 9-10s9 4.5 9 10" /><path d="M6 18v-3M10 19v-4M14 19v-4M18 18v-3" /></>,
  aligner: <><path d="M3 10c0-3 4-5 9-5s9 2 9 5v2c0 3-4 6-9 6s-9-3-9-6v-2Z" /><path d="M7 9v4M12 8v5M17 9v4" /></>,
  wisdom: <><path d="M7 4c-2 0-3.5 1.6-3.5 3.6 0 2.4 1.2 3.6 1.6 6 .3 2 .6 4.9 2 4.9s1.4-2.8 2-4.4c.2-.7.5-1.2 1.6-1.2" /><path d="M15 9l5-5M20 9V4h-5" /></>,
  sparkle: <><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7L19 16Z" /></>,
  jaw: <><path d="M4 6c0 7 3 13 8 13s8-6 8-13" /><path d="M4 6h4M16 6h4M9 14h6" /></>,
  crown: <><path d="M4 8l4 3 4-6 4 6 4-3-2 10H6L4 8Z" /><path d="M6 21h12" /></>,
  shield: <><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z" /><path d="M12 8v8M8 12h8" /></>,
  tmj: <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /><path d="M4 12H2M22 12h-2" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  chevron: <path d="M6 9l6 6 6-6" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  whatsapp: <><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4l-4.5 1.1Z" /><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a5 5 0 0 1-2.7-2.7l.8-1-1-2L9 8.5Z" /></>,
  pin: <><path d="M12 21s7-6 7-11.5A7 7 0 0 0 5 9.5C5 15 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />,
  ear: <><path d="M7 10a5 5 0 1 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0" /><path d="M10 10a2 2 0 1 1 4 0" /></>,
  layers: <><path d="M12 3l9 5-9 5-9-5 9-5Z" /><path d="M3 13l9 5 9-5" /></>,
  scan: <><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" /><path d="M4 12h16" /></>,
  receipt: <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" /><path d="M9 8h6M9 12h6M9 16h3" /></>,
  sterile: <><path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11Z" /><path d="M9.5 14.5l1.8 1.8 3.2-3.6" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  quote: <path d="M9 7H5v6h4l-2 4M19 7h-4v6h4l-2 4" />,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6" /></>,
};

export function Icon({ name, className = "size-6" }: { name: Name; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
