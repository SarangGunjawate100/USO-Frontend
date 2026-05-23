/**
 * Lightweight inline-SVG icon set for the USO Warkari public website.
 * Every icon inherits `currentColor` so it can be tinted with text utilities.
 */
import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const OmIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M5 14a3.5 3.5 0 1 0 3.5-3.5C6 10.5 5 12 5 13.2" />
    <path d="M8.5 10.5C10 9 12.5 9.5 13 12c.4 2-1 3.2-1 4.5 0 1.4 1.2 2 2.3 1.3" />
    <path d="M14.5 8.2c1.6-1.7 4-1.2 5 .3" />
    <circle cx="17.5" cy="5.5" r="1.4" />
    <path d="M14.8 17.6c1.7 1.6 4.6 1 5.7-1.1" />
  </Base>
);

export const LotusIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 20c-4.5 0-8-2.4-8-5.4C6 15 9 16 12 16s6-1 8-1.4C20 17.6 16.5 20 12 20Z" />
    <path d="M12 16c-2.6 0-4-2.8-4-6 2.4 1 4 3.2 4 6Z" />
    <path d="M12 16c2.6 0 4-2.8 4-6-2.4 1-4 3.2-4 6Z" />
    <path d="M12 16c0-3.4 1.4-6.4 0-9.6C10.6 9.6 12 12.6 12 16Z" />
  </Base>
);

export const BookIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Z" />
    <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5Z" />
    <path d="M9 7.5h7M9 11h7" />
  </Base>
);

export const ScrollIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2H8a2 2 0 0 1-2-2Z" />
    <path d="M6 4a2 2 0 0 0-2 2v2h4M9 9h7M9 13h7" />
  </Base>
);

export const SunIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" />
  </Base>
);

export const CalendarIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
    <path d="M3.5 9.5h17M8 3v4M16 3v4M8 14h3" />
  </Base>
);

export const GiftIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 11h16v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
    <path d="M3 7.5h18V11H3zM12 7.5V21" />
    <path d="M12 7.5C12 5 10.5 3.5 8.7 3.5 7.2 3.5 6.5 5 7.5 6.2 8.3 7.2 12 7.5 12 7.5Z" />
    <path d="M12 7.5C12 5 13.5 3.5 15.3 3.5 16.8 3.5 17.5 5 16.5 6.2 15.7 7.2 12 7.5 12 7.5Z" />
  </Base>
);

export const CartIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M3 4h2.5l2 11.5A2 2 0 0 0 9.5 17h8.2a2 2 0 0 0 2-1.6L21 8H6" />
    <circle cx="9.5" cy="20" r="1.4" />
    <circle cx="17.5" cy="20" r="1.4" />
  </Base>
);

export const HeadphonesIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
    <rect x="3" y="13" width="4.5" height="7" rx="1.6" />
    <rect x="16.5" y="13" width="4.5" height="7" rx="1.6" />
  </Base>
);

export const VideoIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="6" width="13" height="12" rx="2.5" />
    <path d="M16 10l5-3v10l-5-3" />
  </Base>
);

export const KidsIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="6.5" r="3" />
    <path d="M6 21c0-3.6 2.7-6.5 6-6.5s6 2.9 6 6.5" />
    <path d="M9.5 6.5h.01M14.5 6.5h.01M10.5 9c1 .8 2 .8 3 0" />
  </Base>
);

export const MapIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4Z" />
    <path d="M9 4v14M15 6v14" />
  </Base>
);

export const MicIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6" />
  </Base>
);

export const SearchIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4.3-4.3" />
  </Base>
);

export const LeafIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M20 4C9 4 4 9 4 18c0 0 0 2 0 2 6 0 16-3 16-16Z" />
    <path d="M4 20C8 14 12 11 17 8" />
  </Base>
);

export const TempleIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 2 6 6.5h12L12 2Z" />
    <path d="M5 6.5h14V10H5zM7 10v10M17 10v10M5 20h14M11 20v-4a1 1 0 0 1 2 0v4" />
  </Base>
);

export const ArrowRightIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Base>
);

export const PlayIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M10 8.5 16 12l-6 3.5Z" fill="currentColor" />
  </Base>
);

export const MenuIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Base>
);

export const CloseIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Base>
);

export const GlobeIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.6 2.5 4 5.6 4 9s-1.4 6.5-4 9c-2.6-2.5-4-5.6-4-9s1.4-6.5 4-9Z" />
  </Base>
);

export const HeartIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 20S4 15 4 9a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11Z" />
  </Base>
);

export const QuoteIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M9 7C6 8 5 10.5 5 14h4v6H4v-6M19 7c-3 1-4 3.5-4 7h4v6h-5v-6" />
  </Base>
);

export const SparkIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
  </Base>
);

export const CheckIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="m5 12.5 4.5 4.5L19 6.5" />
  </Base>
);

export const MailIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </Base>
);

export const PhoneIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M6.5 3.5h3l1.5 4-2 1.4a12 12 0 0 0 5.6 5.6l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" />
  </Base>
);

export const PinIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 21s-7-5.2-7-11a7 7 0 1 1 14 0c0 5.8-7 11-7 11Z" />
    <circle cx="12" cy="10" r="2.6" />
  </Base>
);

export const ClockIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </Base>
);

export const ChatIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M5 5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
    <path d="M8 9.5h8M8 12.5h5" />
  </Base>
);

export const ChevronDownIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="m6 9 6 6 6-6" />
  </Base>
);

export const EyeIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="3" />
  </Base>
);

export const EyeOffIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M3 3l18 18" />
    <path d="M10.6 5.2A10.8 10.8 0 0 1 12 5.1c6 0 9.5 6.9 9.5 6.9a18.3 18.3 0 0 1-3.3 4.1M6.2 6.3A18.2 18.2 0 0 0 2.5 12S6 18.9 12 18.9a10.8 10.8 0 0 0 4-.8" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
  </Base>
);
