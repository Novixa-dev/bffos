const icons = {
  arrowLeft: <path d="M19 12H5m6-6-6 6 6 6" />,
  arrowUp: <path d="M12 19V5m-6 6 6-6 6 6" />,
  flip: <><path d="M20 10a8 8 0 0 0-14-3l-2 3m0-5v5h5m-5 4a8 8 0 0 0 14 3l2-3m0 5v-5h-5" /></>,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronLeft: <path d="m15 6-6 6 6 6" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.8v4.5l2.6 1.6" /></>,
  filter: <path d="M3 4h18l-7 8v6l-4 2v-8L3 4Z" />,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2" /></>,
  pin: <><path d="M20 10c0 6-8 11-8 11s-8-5-8-11a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.6" /></>,
  landmark: <path d="M3 9 12 3l9 6H3Zm2 2v7m5-7v7m4-7v7m5-7v7M3 21h18M3 18h18" />,
  trend: <path d="M4 3v17h17M7 15l5-5 3 3 5-6m-5 0h5v5" />,
  check: <path d="m5 12 4 4 10-10" />,
  educationSector: <><path d="m3 4 7-2 7 2-7 2.3L3 4Zm2 1.2v2l5 1.6 5-1.6v-2M19 8l2-2 2 2v10l-2 3-2-3zM19 9h4M21 6V4" /><path stroke="var(--icon-accent, currentColor)" d="M2 10c3-1 5.7-.5 8 1v10c-2.3-1.5-5-2-8-1V10Zm8 1c2.3-1.5 5-2 8-1v10c-3-1-5.7-.5-8 1M4.5 12.7l3 .7m-3 1.7 3 .7m-3 1.7 3 .7m5-4.8 3-.7m-3 3.1 3-.7m-3 3.1 3-.7" /></>,
  familySector: <><path d="M13.5 9.8c1-2.8 0-7.3-3.2-8C5.7.6 3 3.8 3 7.4c0 1.5-.6 2.3-1.2 3.6.6.6 1.3.8 2.2.8h.8c-.5 1.8-.7 3.6.2 5.3m.8-9.4c2.2-.4 4.1-1.7 5.1-3.2.9 1.5.7 4-.8 5.4-1.1 1.2-2.6 1.4-3.8.6m-2 2.7c-2.6 1.5-3.3 3.4-2.2 5.8 1.6 3.4 5 3.8 8.1 3.5" /><path stroke="var(--icon-accent, currentColor)" d="M10 22c5.6 1 11.8-2.6 12.3-8.2.2-2.3-1.4-4.4-3.7-4.4-1.9 0-3.4 1.8-3.4 3.6 0 1.2.8 2.1 2.1 2.1m-1.8-2c-2 .2-5.7 2.3-7 5-1.1 2.2.1 3.6 2.3 3.4 2.3-.3 4.3-2 5.6-4" /></>,
  healthSector: <><path d="M7 22v-4l-4-4-1-5c-.2-1.3 1.5-1.7 2-.4l1.8 4.2m2.8 2.3L5.5 12a1.2 1.2 0 0 1 1.7-1.5l3 2.7c1.1 1 1.7 2.2 1.7 3.7V22H7Zm10 0v-4l4-4 1-5c.2-1.3-1.5-1.7-2-.4l-1.8 4.2m-2.8 2.3 3.1-3.1a1.2 1.2 0 0 0-1.7-1.5l-3 2.7c-1.1 1-1.7 2.2-1.7 3.7V22H17Z" /><path stroke="var(--icon-accent, currentColor)" d="M12 4c2.8-4.5 8-1 5.5 2.4-1.4 2-3.6 3.4-5.5 4.8-2-1.4-4-2.8-5.5-4.8C4 3 9.2-.5 12 4Zm0 .7v3.1m-1.5-1.5h3" /></>,
  talentSector: <><circle cx="12" cy="16" r="2" /><circle cx="5" cy="15" r="1.7" /><circle cx="19" cy="15" r="1.7" /><path d="M8.3 22v-.7a3.7 3.7 0 0 1 7.4 0v.7H8.3ZM6.5 20H1.8v-.6a3.1 3.1 0 0 1 5.7-1.5M17.5 20h4.7v-.6a3.1 3.1 0 0 0-5.7-1.5" /><path stroke="var(--icon-accent, currentColor)" d="M10.4 10.8v-1C10.4 8.5 8.8 8 8.8 6a3.2 3.2 0 1 1 6.4 0c0 2-1.6 2.5-1.6 3.8v1h-3.2Zm.7 1.6h1.8M12 .5v1m-5 4H6m12 0h-1M7.5 2.2l.8.7m8.2-.7-.8.7" /></>,
  search: <><circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 4.5 4.5" /></>,
  globe: <><circle cx="12" cy="12" r="9.5" /><ellipse cx="12" cy="12" rx="4.1" ry="9.5" /><path d="M2.5 12h19" /></>,
  donation: <><path d="M3 13h3v8H3zM6 14l3-1 4.5 2a1.4 1.4 0 0 1-1 2.6l-2.5-1m3.5 1 4.9-1.8c1.9-.8 2.7 1.3 1.3 2.1l-5.6 3a4 4 0 0 1-3 .2L6 19" /><path d="M15 5c2.6-3.8 8.2.4 0 5.6C6.8 5.4 12.4 1.2 15 5Z" /></>,
  play: <><circle cx="12" cy="12" r="9" /><path d="m10 8 6 4-6 4z" /></>,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  building: <><path d="M2 22h20M4 22V4l10-2v20m0-13 6 2v11M8 22v-4h3v4M7 7h1m2 0h1M7 10h1m2 0h1M7 13h1m2 0h1m6 0h1m-1 3h1m-1 3h1" /></>,
  award: <><path d="m12 2 2.3 1.2 2.7.2 1.3 2.3 2.1 1.7-.2 2.7.2 2.7-2.1 1.7-1.3 2.3-2.7.2-2.3 1.2-2.3-1.2-2.7-.2-1.3-2.3-2.1-1.7.2-2.7-.2-2.7 2.1-1.7L7 3.4l2.7-.2Z" /><circle cx="12" cy="10" r="4" /><path d="m7 17-2 5 3-.9 1.6 1.9 2.3-4.8m5.1-1.2 2 5-3-.9-1.6 1.9-2.3-4.8" /></>,
  graduation: <><path d="m1.5 9 10.5-5 10.5 5L12 14 1.5 9Zm4 2v5c0 4.6 13 4.6 13 0v-5m4-2v7" /></>,
  people: <><circle cx="9" cy="7" r="3.2" /><path d="M2 20v-1.5a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5V20M16 4.1a3.1 3.1 0 0 1 0 6.1m2 3.5a5 5 0 0 1 4 4.8V20" /></>,
};

export function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}
