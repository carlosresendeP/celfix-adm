import type { JSX } from "react";

const paths = {
  screen: (
    <>
      <rect x="6" y="2.5" width="12" height="19" rx="2.6" />
      <path d="M10.5 5.5h3" />
      <path d="M9 12.5l2.2 2.4L15 10.5" />
    </>
  ),
  battery: (
    <>
      <rect x="2.5" y="7" width="15" height="10" rx="2.5" />
      <path d="M20.5 10.5v3" />
      <path d="M10.6 9.4 8 12.8h3.2L9.4 15.6" />
    </>
  ),
  chip: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M10 2.5v3M14 2.5v3M10 18.5v3M14 18.5v3M2.5 10h3M2.5 14h3M18.5 10h3M18.5 14h3" />
    </>
  ),
  water: (
    <>
      <path d="M12 3s6 6.4 6 10.4A6 6 0 0 1 6 13.4C6 9.4 12 3 12 3Z" />
      <path d="M9.2 14.2a3 3 0 0 0 2.6 2.7" />
    </>
  ),
  camera: (
    <>
      <path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h1.8l1.3-2h6.8l1.3 2h1.8A2.5 2.5 0 0 1 21 8.5v8A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5Z" />
      <circle cx="12" cy="12.3" r="3.4" />
    </>
  ),
  unlock: (
    <>
      <rect x="4" y="10.5" width="16" height="10.5" rx="2.5" />
      <path d="M8 10.5V7a4 4 0 0 1 7.6-1.7" />
      <path d="M12 14.6v2.4" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9.2" />
      <path d="M8.2 12.4l2.6 2.6 5-5.4" />
    </>
  ),
  checkLine: <path d="M4.5 12.6l4.6 4.6L19.5 6.8" />,
  play: <path d="M8 5.2v13.6L19 12 8 5.2Z" />,
  arrow: (
    <>
      <path d="M5 12h13" />
      <path d="M12.5 6.2 18.6 12l-6.1 5.8" />
    </>
  ),
  arrowUpRight: (
    <>
      <path d="M7 17 17 7" />
      <path d="M8.6 7H17v8.4" />
    </>
  ),
  chevron: <path d="m6 9.5 6 6 6-6" />,
  star: (
    <path d="m12 3.4 2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9L3.5 9.6l5.9-.8Z" />
  ),
  plus: <path d="M12 6v12M6 12h12" />,
  shield: (
    <>
      <path d="M12 2.8 4.8 6v6c0 4.4 3 7.6 7.2 9.2 4.2-1.6 7.2-4.8 7.2-9.2V6Z" />
      <path d="M9 12.2l2.1 2.1 4-4.2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.2l3.4 2" />
    </>
  ),
  wrench: (
    <path d="M20 5.5a5.2 5.2 0 0 1-6.9 6.6L6.4 18.8a2 2 0 1 1-2.8-2.8l6.7-6.7A5.2 5.2 0 0 1 16.9 2.4l-3 3 .9 3.4 3.4.9Z" />
  ),
  pin: (
    <>
      <path d="M12 21.5s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10.3" r="2.6" />
    </>
  ),
  phone: (
    <path d="M6.5 3h3l1.6 4-2 1.4a12 12 0 0 0 5.6 5.6l1.4-2 4 1.6v3a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 4.5 5.2 2 2 0 0 1 6.5 3Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.4" />
      <path d="m4 7.5 8 5.6 8-5.6" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <circle cx="12" cy="12" r="3.4" />
      <path d="M12 1.8v3M12 19.2v3M1.8 12h3M19.2 12h3" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3.1" />
    </>
  ),
  quote: (
    <path d="M9.5 6C6.4 7.3 4.8 9.7 4.8 13.2c0 3 1.7 4.8 4 4.8 2 0 3.5-1.4 3.5-3.4s-1.4-3.3-3.2-3.3h-.6c.2-1.3 1.2-2.6 2.7-3.4Zm9.7 0c-3.1 1.3-4.7 3.7-4.7 7.2 0 3 1.7 4.8 4 4.8 2 0 3.5-1.4 3.5-3.4s-1.4-3.3-3.2-3.3h-.6c.2-1.3 1.2-2.6 2.7-3.4Z" />
  ),
  spark: (
    <path d="M12 2.6l1.9 5.3 5.3 1.9-5.3 1.9L12 17l-1.9-5.3L4.8 9.8l5.3-1.9Z" />
  ),
} as const;

export type IconName = keyof typeof paths;

const FILLED: IconName[] = ["play", "star", "quote", "spark"];

export function Icon({
  name,
  className = "h-5 w-5",
  strokeWidth = 1.7,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}): JSX.Element {
  const filled = FILLED.includes(name);
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
