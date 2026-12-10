import { cn } from "@/lib/cn";

/** Monogramme « D pixelisé » de Digitaria, en SVG (hérite de la couleur du texte). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden fill="currentColor">
      <defs>
        <clipPath id="dg-clip">
          <path d="M0 0H21V21H40V40H0Z" />
        </clipPath>
      </defs>
      <path
        clipPath="url(#dg-clip)"
        fillRule="evenodd"
        d="M3 5h14c9 0 15 6.5 15 15s-6 15-15 15H3V5Zm8 7.5v15h6c4.5 0 7-3.3 7-7.5s-2.5-7.5-7-7.5h-6Z"
      />
      <rect x="22" y="5" width="4" height="4" rx="0.6" />
      <rect x="27.5" y="7.5" width="3.5" height="3.5" rx="0.6" />
      <rect x="32.5" y="10" width="3" height="3" rx="0.5" />
      <rect x="25" y="11" width="2.6" height="2.6" rx="0.5" />
      <rect x="29" y="13.5" width="3.6" height="3.6" rx="0.6" />
      <rect x="34" y="16" width="2.4" height="2.4" rx="0.4" />
      <rect x="25.5" y="16.5" width="2.4" height="2.4" rx="0.4" />
    </svg>
  );
}

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "grid size-9 place-items-center rounded-[10px]",
          light ? "bg-white text-blue" : "bg-blue text-white",
        )}
      >
        <LogoMark className="size-6" />
      </span>
      <span className="font-display text-[22px] font-semibold tracking-[-0.03em]">Digitaria</span>
    </span>
  );
}
