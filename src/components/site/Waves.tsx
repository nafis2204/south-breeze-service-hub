import { cn } from "@/lib/utils";

/** Three wavy lines echoing the logo. Decorative. */
export function Waves({ className }: { className?: string }) {
  const d = (y: number) =>
    `M0 ${y} C 40 ${y - 22}, 80 ${y - 22}, 120 ${y} S 200 ${y + 22}, 240 ${y} S 320 ${y - 22}, 360 ${y} S 440 ${y + 22}, 480 ${y} S 560 ${y - 22}, 600 ${y}`;
  return (
    <svg
      viewBox="0 0 600 150"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
    >
      <path d={d(35)} stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path d={d(75)} stroke="var(--brand)" strokeWidth="6" strokeLinecap="round" />
      <path d={d(115)} stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

/** Soft wave edge between two sections; set the color with text-*. */
export function WaveEdge({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("pointer-events-none block h-10 w-full sm:h-16", className)}
    >
      <path
        fill="currentColor"
        d="M0 40 C 180 0, 360 0, 540 36 S 900 80, 1080 44 S 1320 4, 1440 30 V80 H0 Z"
      />
    </svg>
  );
}
