/** One consistent line-icon set (20px grid, 1.7 stroke, currentColor). */
const P: Record<string, string> = {
  contact:
    "M10 10.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4.5 16.2c.7-2.4 2.9-3.7 5.5-3.7s4.8 1.3 5.5 3.7",
  custom_object:
    "M10 2.6 16.5 6v8L10 17.4 3.5 14V6L10 2.6ZM3.7 6.2 10 9.6l6.3-3.4M10 9.6v7.6",
  custom_value: "M7.5 4C5.8 4 5.5 5 5.5 6.5S5.8 10 4 10c1.8 0 1.5 1.5 1.5 3.5S5.8 16 7.5 16M12.5 4c1.7 0 2 1 2 2.5S14.2 10 16 10c-1.8 0-1.5 1.5-1.5 3.5s.3 2.5-2 2.5",
  tag: "M3.2 8.4V4.2a1 1 0 0 1 1-1h4.2a2 2 0 0 1 1.4.6l6 6a2 2 0 0 1 0 2.8l-4 4a2 2 0 0 1-2.8 0l-6-6a2 2 0 0 1-.6-1.4ZM6.6 6.6h.01",
  pipeline: "M3.3 4.5h3.2v11H3.3zM8.4 4.5h3.2v7.3H8.4zM13.5 4.5h3.2v9.2h-3.2z",
  workflow:
    "M11 2.5 4.5 11h4l-1 6.5L15 9h-4l0-6.5Z",
  search: "M9 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM13.5 13.5 17 17",
  close: "M5 5l10 10M15 5 5 15",
  chevron: "M7.5 4.5 13 10l-5.5 5.5",
  chevdown: "M4.5 7.5 10 13l5.5-5.5",
  copy: "M7 7V4.6a1 1 0 0 1 1-1h7.4a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H13M3.6 8h7.8a1 1 0 0 1 1 1v6.4a1 1 0 0 1-1 1H3.6a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z",
  check: "M4 10.5 8 14.5 16 5.5",
  sparkle:
    "M10 3c.4 2.7 1.3 3.6 4 4-2.7.4-3.6 1.3-4 4-.4-2.7-1.3-3.6-4-4 2.7-.4 3.6-1.3 4-4ZM15.5 11.5c.2 1.3.6 1.8 2 2-1.4.2-1.8.7-2 2-.2-1.3-.6-1.8-2-2 1.4-.2 1.8-.7 2-2Z",
  arrow: "M4 10h12M11.5 5.5 16 10l-4.5 4.5",
  warn: "M10 3.4 17.2 16H2.8L10 3.4ZM10 8v3.6M10 13.8h.01",
  link: "M8.4 11.6a3 3 0 0 0 4.3.1l2.1-2.1a3 3 0 0 0-4.3-4.3l-1 .95M11.6 8.4a3 3 0 0 0-4.3-.1l-2.1 2.1a3 3 0 0 0 4.3 4.3l1-.95",
  layers: "M10 3 3 6.7l7 3.7 7-3.7L10 3ZM3 11l7 3.7 7-3.7M3 13.4 10 17l7-3.6",
  plus: "M10 4v12M4 10h12",
  dot: "M10 10h.01",
  bolt: "M11 2.5 4.5 11h4l-1 6.5L15 9h-4l0-6.5Z",
  grid: "M3.5 3.5h5v5h-5zM11.5 3.5h5v5h-5zM3.5 11.5h5v5h-5zM11.5 11.5h5v5h-5z",
  play: "M6.5 4.5 15 10l-8.5 5.5V4.5Z",
  calendar: "M4 5.5h12v11H4zM4 8.5h12M7 3.5v3M13 3.5v3",
  external: "M8.5 5H5.5A1.5 1.5 0 0 0 4 6.5v8A1.5 1.5 0 0 0 5.5 16h8a1.5 1.5 0 0 0 1.5-1.5V11.5M11.5 4.5H15.5V8.5M15.5 4.5 9.5 10.5",
  book: "M10 5.4C8.4 4.4 6 4.4 4 5v10c2-.6 4.4-.6 6 .5 1.6-1.1 4-1.1 6-.5V5c-2-.6-4.4-.6-6 .4ZM10 5.8V15.5",
  lock: "M6.2 9V7a3.8 3.8 0 0 1 7.6 0v2M5 9h10v7H5zM10 12v2",
  field: "M3.5 6.2h13v7.6h-13zM6.4 6.2v7.6",
  minus: "M4 10h12",
  phone: "M4 4.8a1 1 0 0 1 1-1h2.1l1.2 3-1.6 1a8 8 0 0 0 4.9 4.9l1-1.6 3 1.2V16a1 1 0 0 1-1 1A12.2 12.2 0 0 1 4 4.8Z",
  chat: "M4 4.5h12a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H9l-3.5 3v-3H4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Z",
  task: "M4 5.5h7M4 10h7M4 14.5h5M14 4.5l2 2 3.5-3.5",
  expand: "M7.5 3.5H3.5V7.5M12.5 3.5H16.5V7.5M7.5 16.5H3.5V12.5M12.5 16.5H16.5V12.5",
  compress: "M3.5 7.5H7.5V3.5M16.5 7.5H12.5V3.5M3.5 12.5H7.5V16.5M16.5 12.5H12.5V16.5",
  building: "M5 16.5V5a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v11.5M12 16.5V9h3v7.5M3.8 16.5h12.4M7.6 7h2M7.6 10h2M7.6 13h2",
};

export function Icon({
  name,
  size = 18,
  strokeWidth = 1.7,
  className,
}: {
  name: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  const d = P[name] || P.dot;
  const fillMode = name === "sparkle" || name === "play"; // these read better filled
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill={fillMode ? "currentColor" : "none"}
      stroke={fillMode ? "none" : "currentColor"}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {d.split("M").filter(Boolean).map((seg, i) => (
        <path key={i} d={"M" + seg} />
      ))}
    </svg>
  );
}
