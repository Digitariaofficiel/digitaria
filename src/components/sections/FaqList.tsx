import { Plus } from "@/components/ui/Icons";

/** Accordéon FAQ sans JavaScript (<details>) : toutes les réponses sont dans le HTML, idéal pour le SEO. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => (
        <details
          key={item.q}
          open={i === 0}
          className="group rounded-card border border-line bg-white/60 transition-colors open:border-blue open:bg-white hover:bg-white"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-6 text-[17px] font-medium sm:p-7 [&::-webkit-details-marker]:hidden">
            <h3 className="font-sans text-[17px] font-medium tracking-normal">{item.q}</h3>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-paper transition-transform duration-500 ease-out-expo group-open:rotate-45 group-open:bg-blue group-open:text-white">
              <Plus className="size-4" />
            </span>
          </summary>
          <p className="px-6 pb-7 text-[16px] leading-relaxed text-mute sm:px-7">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
