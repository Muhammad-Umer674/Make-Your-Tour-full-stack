import type { ReactNode, SVGProps } from "react";

export type IconName =
  | "sparkles"
  | "mountain"
  | "shield"
  | "whatsapp"
  | "phone"
  | "map"
  | "calendar"
  | "users"
  | "star"
  | "heart"
  | "briefcase"
  | "compass"
  | "car"
  | "hotel"
  | "meal"
  | "ticket"
  | "search"
  | "cart"
  | "bot"
  | "arrow"
  | "clock"
  | "check"
  | "leaf"
  | "camera";

const paths: Record<IconName, ReactNode> = {
  sparkles: <><path d="M12 3l1.7 5.1L19 10l-5.3 1.9L12 17l-1.7-5.1L5 10l5.3-1.9L12 3z" /><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" /><path d="M5 15l.8 2.2L8 18l-2.2.8L5 21l-.8-2.2L2 18l2.2-.8L5 15z" /></>,
  mountain: <><path d="M3 19h18" /><path d="M5 19l6-12 4 8 2-4 4 8" /><path d="M11 7l2.2 4.4L11 10l-2 3" /></>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" /><path d="M9 12l2 2 4-5" /></>,
  whatsapp: <><path d="M20 11.6A8.2 8.2 0 0 1 7.8 18.8L3 20l1.3-4.6A8.2 8.2 0 1 1 20 11.6z" /><path d="M9.1 8.8c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .6.4l.8 1.9c.1.2.1.4-.1.6l-.4.5c-.2.2-.2.4 0 .7.5.9 1.3 1.7 2.4 2.2.3.2.5.1.7-.1l.6-.7c.2-.2.4-.2.7-.1l1.8.9c.3.1.4.3.4.6-.1.8-.7 1.5-1.5 1.6-1.1.1-3-.5-4.8-2.2-1.8-1.7-2.9-3.9-2.8-5 0-.3.1-.6.2-.8z" /></>,
  phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1A19.5 19.5 0 0 1 5.2 13 19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z" /></>,
  map: <><path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3z" /><path d="M9 3v15" /><path d="M15 6v15" /></>,
  calendar: <><path d="M8 2v4" /><path d="M16 2v4" /><rect x="3" y="4" width="18" height="18" rx="3" /><path d="M3 10h18" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9" /><path d="M16 3.1a4 4 0 0 1 0 7.8" /></>,
  star: <path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3z" />,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />,
  briefcase: <><rect x="2" y="7" width="20" height="14" rx="3" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /><path d="M2 13h20" /></>,
  compass: <><circle cx="12" cy="12" r="10" /><path d="M16 8l-2.2 5.8L8 16l2.2-5.8L16 8z" /></>,
  car: <><path d="M5 17h14" /><path d="M6 17l1.2-6.2A3 3 0 0 1 10.1 8h3.8a3 3 0 0 1 2.9 2.8L18 17" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></>,
  hotel: <><path d="M4 22V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v18" /><path d="M9 22v-5h3v5" /><path d="M8 6h1" /><path d="M12 6h1" /><path d="M8 10h1" /><path d="M12 10h1" /><path d="M20 22V10a2 2 0 0 0-2-2h-1" /></>,
  meal: <><path d="M4 3v8" /><path d="M8 3v8" /><path d="M6 3v19" /><path d="M14 3v8a4 4 0 0 0 4 4v7" /></>,
  ticket: <><path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4V8z" /><path d="M13 6v14" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></>,
  cart: <><path d="M6 6h15l-1.5 8.5a2 2 0 0 1-2 1.5H9a2 2 0 0 1-2-1.6L5 3H2" /><circle cx="9" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></>,
  bot: <><rect x="4" y="8" width="16" height="12" rx="4" /><path d="M12 4v4" /><circle cx="9" cy="14" r="1" /><circle cx="15" cy="14" r="1" /><path d="M9 18h6" /></>,
  arrow: <><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></>,
  clock: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>,
  check: <path d="M20 6L9 17l-5-5" />,
  leaf: <><path d="M5 21c8-2 14-8 16-18-10 2-16 8-18 16 4 0 8-1 12-5" /></>,
  camera: <><path d="M4 8h4l2-3h4l2 3h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z" /><circle cx="12" cy="14" r="4" /></>,
};

export function Icon({ name, className = "h-5 w-5", ...props }: SVGProps<SVGSVGElement> & { name: IconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
