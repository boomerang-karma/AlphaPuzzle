import type { ReactNode } from "react";

const ICONS: Record<string, ReactNode> = {
  play: "▶",
  explore: "✦",
  progress: "↗",
  grownups: "⌂",
  star: "★",
  flame: "◆",
  hint: "✦",
  sound: "◖))",
  check: "✓",
  close: "×",
  back: "←",
  forward: "→",
  lock: "●",
  settings: "⚙",
  calendar: "▦",
  trophy: "♛",
  book: "▤",
  clock: "◷",
  box: "▦",
};

export function Icon({
  name,
  label,
}: {
  name: keyof typeof ICONS;
  label?: string;
}) {
  return (
    <span
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className="icon"
    >
      {ICONS[name]}
    </span>
  );
}
