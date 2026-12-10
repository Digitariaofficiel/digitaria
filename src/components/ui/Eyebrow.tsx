import { cn } from "@/lib/cn";

export function Eyebrow({ children, dark = false, className }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-medium tracking-wide",
        dark ? "border-white/15 bg-white/5 text-white/80" : "border-line bg-white/70 text-ink",
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-[2px] ring-2", dark ? "bg-lime ring-lime/30" : "bg-blue ring-blue/25")} />
      {children}
    </span>
  );
}
