import { cn } from "@/lib/cn";
import { ArrowUpRight } from "./Icons";

type Variant = "blue" | "dark" | "lime" | "light" | "outline";

const styles: Record<Variant, { root: string; icon: string }> = {
  blue: { root: "bg-blue text-white hover:bg-blue-deep", icon: "bg-lime text-ink" },
  dark: { root: "bg-ink text-white hover:bg-ink-2", icon: "bg-lime text-ink" },
  lime: { root: "bg-lime text-ink hover:bg-[#c5ea83]", icon: "bg-ink text-lime" },
  light: { root: "bg-white text-ink hover:bg-white/90", icon: "bg-blue text-white" },
  outline: { root: "border border-ink/15 bg-white/40 text-ink hover:border-blue/50", icon: "bg-blue text-white" },
};

type Props = {
  href: string;
  children: string;
  variant?: Variant;
  className?: string;
  external?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "href">;

/** Bouton avec texte qui « roule » et flèche qui s'échange au survol. */
export function Button({ href, children, variant = "blue", className, external, ...rest }: Props) {
  const s = styles[variant];
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group inline-flex h-[52px] items-center justify-between gap-4 rounded-btn py-1.5 pr-1.5 pl-5 text-[15px] font-medium transition-colors duration-300",
        s.root,
        className,
      )}
      {...rest}
    >
      <RollText>{children}</RollText>
      <ArrowBox className={s.icon} />
    </a>
  );
}

export function RollText({ children }: { children: string }) {
  return (
    <span className="relative block overflow-hidden whitespace-nowrap">
      <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}

export function ArrowBox({ className }: { className?: string }) {
  return (
    <span className={cn("relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-[9px]", className)}>
      <ArrowUpRight className="size-[18px] transition-transform duration-500 ease-out-expo group-hover:translate-x-6 group-hover:-translate-y-6" />
      <ArrowUpRight className="absolute size-[18px] -translate-x-6 translate-y-6 transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0" />
    </span>
  );
}
