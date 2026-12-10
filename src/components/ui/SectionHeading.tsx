import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";
import { SplitText } from "./SplitText";

type Props = {
  eyebrow: string;
  title: string;
  lead?: string;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, lead, dark, align = "left", className }: Props) {
  return (
    <div className={cn("flex flex-col gap-5", align === "center" && "items-center text-center", className)}>
      <Reveal>
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      </Reveal>
      <SplitText
        className={cn(
          "max-w-[16ch] text-[40px] sm:text-5xl lg:text-[56px] text-balance",
          dark ? "text-white" : "text-ink",
        )}
      >
        {title}
      </SplitText>
      {lead && (
        <Reveal delay={0.15}>
          <p className={cn("max-w-xl text-[17px] leading-relaxed", dark ? "text-white/65" : "text-mute")}>{lead}</p>
        </Reveal>
      )}
    </div>
  );
}
