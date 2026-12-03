import logo from "@/assets/south-breeze-logo.png.asset.json";
import { cn } from "@/lib/utils";

export function Logo({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <img src={logo.url} alt="" width={44} height={44} className={cn("size-11 shrink-0 rounded-full", onDark && "ring-1 ring-primary-foreground/30")} />
      <span className="flex flex-col font-sans text-[1.05rem] leading-[1.05] font-extrabold tracking-[0.08em]">
        <span className={onDark ? "text-primary-foreground" : "text-primary"}>SOUTH</span>
        <span className="text-brand">BREEZE</span>
      </span>
    </span>
  );
}
